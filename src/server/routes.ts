import fs from 'node:fs';
import path from 'node:path';
import express, { type Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { asc, desc, eq, ilike } from 'drizzle-orm';
import { db } from '../db/index.ts';
import {
  announcements,
  batches,
  branches,
  certificates,
  courses,
  enquiries,
  events,
  facultyProfiles,
  faqs,
  galleryItems,
  notifications,
  siteSettings,
  studentFeedback,
} from '../db/schema.ts';
import { ensureSeeded } from '../db/seed.ts';
import { resolveSafeUploadPath } from '../lib/security.ts';

const UPLOADS_DIR = path.resolve(process.cwd(), 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

const publicWriteLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many submissions from this session. Please try again shortly.' },
});

const verifyLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Rate limit exceeded for certificate verification.' },
});

async function getSettingsMap(): Promise<Record<string, string>> {
  const rows = await db.select().from(siteSettings);
  const map: Record<string, string> = {};
  for (const row of rows) {
    map[row.key] = row.value;
  }
  return map;
}

function cleanPublicCopy(text: string): string {
  return text
    .replace(/maintained via the Admin Dashboard\./gi, 'shared during campus counselling.')
    .replace(/editable in the Admin Panel\./gi, 'shared during campus counselling.')
    .replace(/configurable by the Admin\./gi, 'shared during admission counselling.')
    .replace(/managed in the institute Admin Panel\./gi, 'provided during campus counselling.')
    .replace(/managed in the Admin Panel\./gi, 'provided during campus counselling.')
    .replace(/and digital assignment reviews via our integrated portal\./gi, 'practical lab reviews, and exam preparation.');
}

export function createApiRouter(): Router {
  const router = express.Router();

  // Lazy seed middleware — guarantees tables are populated without startup probes
  router.use(async (_req, res, next) => {
    try {
      await ensureSeeded();
      next();
    } catch (error) {
      console.error('Database initialization failed:', error);
      res.status(503).json({ error: 'Database service temporarily unavailable. Please retry.' });
    }
  });

  // =========================================================================
  // PUBLIC INSTITUTE ENDPOINTS
  // =========================================================================

  router.get('/public/bootstrap', async (_req, res) => {
    try {
      const [
        rawSettings,
        branchRows,
        rawCourseRows,
        facultyRows,
        announcementRows,
        eventRows,
        galleryRows,
        faqRows,
        feedbackRows,
      ] = await Promise.all([
        getSettingsMap(),
        db.select().from(branches).orderBy(desc(branches.isPrimary), asc(branches.id)),
        db.select().from(courses).orderBy(asc(courses.sortOrder), asc(courses.id)),
        db.select().from(facultyProfiles).orderBy(asc(facultyProfiles.sortOrder), asc(facultyProfiles.id)),
        db
          .select()
          .from(announcements)
          .where(eq(announcements.audience, 'all'))
          .orderBy(desc(announcements.publishedAt))
          .limit(8),
        db.select().from(events).orderBy(asc(events.eventDate), asc(events.id)),
        db.select().from(galleryItems).orderBy(desc(galleryItems.createdAt), asc(galleryItems.id)),
        db.select().from(faqs).orderBy(asc(faqs.sortOrder), asc(faqs.id)),
        db
          .select()
          .from(studentFeedback)
          .where(eq(studentFeedback.approved, true))
          .orderBy(desc(studentFeedback.createdAt)),
      ]);

      const settings: Record<string, string> = { ...rawSettings };
      if (
        !settings['logoUrl'] ||
        settings['logoUrl'].includes('institute_crest_logo_') ||
        settings['logoUrl'].includes('77cdac8e') ||
        settings['logoUrl'].includes('download__fb2c8f6e')
      ) {
        settings['logoUrl'] = '/assets/rkt-logo.svg';
      }
      if (
        !settings['instituteName'] ||
        settings['instituteName'] === 'BRIGHT FUTURE COMPUTER TRAINING CENTRE' ||
        settings['instituteName'] === 'Bright Future Computer Training Center'
      ) {
        settings['instituteName'] = 'Bright Future Computer Training Centre';
      }
      if (
        !settings['shortName'] ||
        settings['shortName'] === 'Bright Future' ||
        settings['shortName'] === 'Bright Future Computer Training Center'
      ) {
        settings['shortName'] = 'Bright Future Computer Training Centre';
      }
      if (
        !settings['logoAffiliationLabel'] ||
        settings['logoAffiliationLabel'].includes('R.K.T.') ||
        settings['logoAffiliationLabel'] === 'Bright Future Computer Training Center'
      ) {
        settings['logoAffiliationLabel'] = 'Bright Future Computer Training Centre';
      }
      if (settings['aboutIntro']?.includes('Bright Future Computer Training Center')) {
        settings['aboutIntro'] = settings['aboutIntro'].replaceAll(
          'Bright Future Computer Training Center',
          'Bright Future Computer Training Centre',
        );
      }
      if (!settings['contactPhone'] || settings['contactPhone'].includes('9643117042')) {
        settings['contactPhone'] = '+91 9992369151';
      }
      if (!settings['whatsappNumber'] || settings['whatsappNumber'].includes('9643117042')) {
        settings['whatsappNumber'] = '919992369151';
      }
      if (!settings['contactEmail'] || settings['contactEmail'] !== 'rktiitm@gmail.com') {
        settings['contactEmail'] = 'rktiitm@gmail.com';
      }
      if (!settings['heroHeadline'] || settings['heroHeadline'] === 'Build Your Skills. Shape Your Future.') {
        settings['heroHeadline'] = 'Learn Today. Lead Tomorrow.';
      }
      if (settings['facultySupport']) {
        settings['facultySupport'] = cleanPublicCopy(settings['facultySupport']);
      }
      const normalizedBranches = branchRows.map((b) => ({
        ...b,
        phone: b.phone?.includes('9643117042') ? '+91 9992369151' : b.phone,
      }));
      const normalizedFaqs = faqRows.map((f) => ({
        ...f,
        answer: f.answer.replaceAll('9643117042', '9992369151'),
      }));
      const courseRows = rawCourseRows.map((c) => ({
        ...c,
        description: cleanPublicCopy(c.description),
      }));

      res.json({
        settings,
        branches: normalizedBranches,
        courses: courseRows,
        faculty: facultyRows,
        announcements: announcementRows,
        events: eventRows,
        gallery: galleryRows,
        faqs: normalizedFaqs,
        feedback: feedbackRows,
      });
    } catch (error) {
      console.error('Failed to load public bootstrap:', error);
      res.status(500).json({ error: 'Failed to load institute data.' });
    }
  });

  router.get('/public/courses', async (_req, res) => {
    try {
      const rows = await db.select().from(courses).orderBy(asc(courses.sortOrder), asc(courses.id));
      res.json({
        courses: rows.map((c) => ({
          ...c,
          description: cleanPublicCopy(c.description),
        })),
      });
    } catch (error) {
      console.error('Failed to load courses:', error);
      res.status(500).json({ error: 'Failed to load courses.' });
    }
  });

  router.get('/public/courses/:slug', async (req, res) => {
    try {
      const [course] = await db
        .select()
        .from(courses)
        .where(eq(courses.slug, req.params.slug))
        .limit(1);
      if (!course) {
        res.status(404).json({ error: 'Course not found.' });
        return;
      }
      const courseBatches = await db
        .select()
        .from(batches)
        .where(eq(batches.courseId, course.id))
        .orderBy(asc(batches.startDate));
      res.json({
        course: { ...course, description: cleanPublicCopy(course.description) },
        batches: courseBatches,
      });
    } catch (error) {
      console.error('Failed to load course detail:', error);
      res.status(500).json({ error: 'Failed to load course details.' });
    }
  });

  const enquirySchema = z.object({
    fullName: z.string().trim().min(2, 'Full name is required').max(120),
    phone: z
      .string()
      .trim()
      .refine((v) => /^\+?\d{10,15}$/.test(v.replace(/[\s\-()]/g, '')), 'Valid phone number required'),
    email: z.string().trim().email('Valid email required').optional().or(z.literal('')),
    courseInterest: z.string().trim().min(1, 'Course selection is required').max(160),
    branchId: z.number().int().positive().nullable().optional(),
    message: z.string().trim().max(1000).optional().default(''),
  });

  router.post('/public/enquiries', publicWriteLimiter, async (req, res) => {
    const parsed = enquirySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid enquiry input.' });
      return;
    }
    try {
      const [created] = await db
        .insert(enquiries)
        .values({
          fullName: parsed.data.fullName,
          phone: parsed.data.phone,
          email: parsed.data.email || null,
          courseInterest: parsed.data.courseInterest,
          branchId: parsed.data.branchId ?? null,
          message: parsed.data.message || '',
          status: 'new',
        })
        .returning();

      await db.insert(notifications).values({
        userId: null,
        targetRole: 'admin',
        title: 'New Admission Enquiry',
        message: `${parsed.data.fullName} enquired about ${parsed.data.courseInterest} (${parsed.data.phone}).`,
        category: 'enquiry',
      });

      res.status(201).json({ enquiry: created });
    } catch (error) {
      console.error('Failed to save enquiry:', error);
      res.status(500).json({ error: 'Could not submit enquiry. Please try again.' });
    }
  });

  const feedbackSchema = z.object({
    studentName: z.string().trim().min(2, 'Name is required').max(120),
    courseName: z.string().trim().min(2, 'Course name is required').max(160),
    rating: z.number().int().min(1).max(5),
    comment: z.string().trim().min(10, 'Please share at least 10 characters of feedback').max(800),
  });

  router.post('/public/feedback', publicWriteLimiter, async (req, res) => {
    const parsed = feedbackSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid feedback input.' });
      return;
    }
    try {
      const [created] = await db
        .insert(studentFeedback)
        .values({
          studentName: parsed.data.studentName,
          courseName: parsed.data.courseName,
          rating: parsed.data.rating,
          comment: parsed.data.comment,
          approved: false,
          isDemo: false,
        })
        .returning();
      res.status(201).json({
        feedback: created,
        message: 'Thank you for your feedback. It will appear publicly once verified by the institute administration.',
      });
    } catch (error) {
      console.error('Failed to save feedback:', error);
      res.status(500).json({ error: 'Could not submit feedback.' });
    }
  });

  router.get('/public/certificates/verify', verifyLimiter, async (req, res) => {
    const rawNo = typeof req.query['certificateNo'] === 'string' ? req.query['certificateNo'].trim() : '';
    if (!rawNo || rawNo.length < 4 || rawNo.length > 60) {
      res.status(400).json({ error: 'Please enter a valid Certificate Number.' });
      return;
    }
    try {
      const [cert] = await db
        .select()
        .from(certificates)
        .where(ilike(certificates.certificateNo, rawNo))
        .limit(1);
      if (!cert) {
        res.json({
          found: false,
          certificate: null,
          error: 'No certificate record found for that certificate number.',
        });
        return;
      }
      res.json({ found: true, certificate: cert });
    } catch (error) {
      console.error('Certificate verification failed:', error);
      res.status(500).json({ error: 'Certificate verification failed.' });
    }
  });

  return router;
}

export function registerSafeUploadsHandler(app: express.Express) {
  app.get('/uploads/:filename', (req, res) => {
    const target = resolveSafeUploadPath(UPLOADS_DIR, req.params.filename);
    if (!target || !fs.existsSync(target)) {
      res.status(404).json({ error: 'File not found.' });
      return;
    }
    const ext = path.extname(target).toLowerCase();
    res.setHeader('X-Content-Type-Options', 'nosniff');
    if (!['.png', '.jpg', '.jpeg', '.webp'].includes(ext)) {
      res.setHeader('Content-Disposition', `attachment; filename="${path.basename(target)}"`);
    }
    res.sendFile(target);
  });
}
