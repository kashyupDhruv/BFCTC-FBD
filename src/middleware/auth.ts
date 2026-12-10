import type { Request, Response, NextFunction } from 'express';
import { eq } from 'drizzle-orm';
import { adminAuth } from '../lib/firebase-admin.ts';
import { verifySessionToken } from '../lib/security.ts';
import { db } from '../db/index.ts';
import { users } from '../db/schema.ts';

export interface AuthenticatedUser {
  id: number;
  uid: string | null;
  email: string;
  role: 'admin' | 'teacher' | 'student';
  fullName: string;
  phone: string | null;
  enrollmentNo: string | null;
  branchId: number | null;
  avatarUrl: string | null;
  isDemo: boolean;
}

export interface AuthRequest extends Request {
  dbUser?: AuthenticatedUser;
}

const OWNER_ADMIN_EMAIL = 'devilkashyup@gmail.com';

export const requireAuth = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Unauthorized: Missing authentication token' });
    return;
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    res.status(401).json({ error: 'Unauthorized: Empty token' });
    return;
  }

  try {
    // Path 1: Server-signed institute session token
    if (token.startsWith('bf.')) {
      const payload = verifySessionToken(token);
      if (!payload) {
        res.status(401).json({ error: 'Session expired or invalid. Please sign in again.' });
        return;
      }
      const rows = await db
        .select()
        .from(users)
        .where(eq(users.id, payload.userId))
        .limit(1);
      const found = rows[0];
      if (!found || !found.active) {
        res.status(401).json({ error: 'Account inactive or not found.' });
        return;
      }
      req.dbUser = {
        id: found.id,
        uid: found.uid,
        email: found.email,
        role: found.role as AuthenticatedUser['role'],
        fullName: found.fullName,
        phone: found.phone,
        enrollmentNo: found.enrollmentNo,
        branchId: found.branchId,
        avatarUrl: found.avatarUrl,
        isDemo: found.isDemo,
      };
      next();
      return;
    }

    // Path 2: Firebase Auth ID token
    const decoded = await adminAuth.verifyIdToken(token);
    const email = (decoded.email ?? '').toLowerCase();
    const uid = decoded.uid;

    let [found] = await db.select().from(users).where(eq(users.uid, uid)).limit(1);

    if (!found && email) {
      const byEmail = await db.select().from(users).where(eq(users.email, email)).limit(1);
      if (byEmail[0]) {
        const updated = await db
          .update(users)
          .set({ uid })
          .where(eq(users.id, byEmail[0].id))
          .returning();
        found = updated[0];
      }
    }

    if (!found) {
      const initialRole = email === OWNER_ADMIN_EMAIL ? 'admin' : 'student';
      const enrollmentNo =
        initialRole === 'student'
          ? `BF-${new Date().getFullYear()}-${uid.slice(0, 6).toUpperCase()}`
          : null;
      const inserted = await db
        .insert(users)
        .values({
          uid,
          email: email || `${uid}@firebase.local`,
          role: initialRole,
          fullName: decoded.name || email.split('@')[0] || 'Portal User',
          enrollmentNo,
          avatarUrl: decoded.picture || null,
          isDemo: false,
          active: true,
        })
        .onConflictDoUpdate({
          target: users.uid,
          set: { email: email || `${uid}@firebase.local` },
        })
        .returning();
      found = inserted[0];
    }

    if (!found || !found.active) {
      res.status(403).json({ error: 'Account is disabled. Contact the institute administrator.' });
      return;
    }

    req.dbUser = {
      id: found.id,
      uid: found.uid,
      email: found.email,
      role: found.role as AuthenticatedUser['role'],
      fullName: found.fullName,
      phone: found.phone,
      enrollmentNo: found.enrollmentNo,
      branchId: found.branchId,
      avatarUrl: found.avatarUrl,
      isDemo: found.isDemo,
    };
    next();
  } catch (error) {
    console.error('Authentication verification failed:', error);
    res.status(401).json({ error: 'Unauthorized: Invalid authentication token' });
  }
};

export function requireRole(...allowedRoles: Array<'admin' | 'teacher' | 'student'>) {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.dbUser) {
      res.status(401).json({ error: 'Authentication required' });
      return;
    }
    if (!allowedRoles.includes(req.dbUser.role)) {
      res.status(403).json({
        error: `Access denied. Required role: ${allowedRoles.join(' or ')}.`,
      });
      return;
    }
    next();
  };
}
