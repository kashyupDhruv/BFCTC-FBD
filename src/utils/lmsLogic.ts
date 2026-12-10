export interface AttendanceRecordLike {
  status: string;
}

export interface CourseFilterable {
  title: string;
  code: string;
  category: string;
  description: string;
  syllabus: string[];
  skills: string[];
}

export interface EnquiryInput {
  fullName: string;
  phone: string;
  email?: string;
  courseInterest: string;
  message?: string;
}

export function calculateGrade(marksObtained: number, maxMarks: number): string {
  if (maxMarks <= 0 || Number.isNaN(marksObtained) || Number.isNaN(maxMarks)) {
    return 'N/A';
  }
  const pct = (marksObtained / maxMarks) * 100;
  if (pct >= 90) return 'A+';
  if (pct >= 80) return 'A';
  if (pct >= 70) return 'B+';
  if (pct >= 60) return 'B';
  if (pct >= 50) return 'C';
  if (pct >= 40) return 'D';
  return 'F';
}

export function calculateAttendanceSummary(records: AttendanceRecordLike[]) {
  let present = 0;
  let absent = 0;
  let late = 0;
  for (const r of records) {
    if (r.status === 'present') present += 1;
    else if (r.status === 'absent') absent += 1;
    else if (r.status === 'late') late += 1;
  }
  const total = present + absent + late;
  // Late counts as attended for percentage summary
  const percentage = total === 0 ? 0 : Math.round(((present + late) / total) * 100);
  return { present, absent, late, total, percentage };
}

export function validatePhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-()]/g, '');
  return /^\+?\d{10,15}$/.test(cleaned);
}

export function validateEmail(email: string): boolean {
  if (!email.trim()) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validateEnquiryInput(input: EnquiryInput): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!input.fullName || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  if (!input.phone || !validatePhone(input.phone)) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }
  if (input.email && !validateEmail(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!input.courseInterest || input.courseInterest.trim().length === 0) {
    errors.courseInterest = 'Please select a course of interest.';
  }
  return errors;
}

export function sanitizeSafeUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (
    trimmed.startsWith('/uploads/') ||
    trimmed.startsWith('/src/assets/') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://')
  ) {
    return trimmed;
  }
  return null;
}

export function filterCourses<T extends CourseFilterable>(
  list: T[],
  query: string,
  category: string,
): T[] {
  const q = query.trim().toLowerCase();
  return list.filter((course) => {
    const matchesCategory = !category || category === 'All' || course.category === category;
    if (!matchesCategory) return false;
    if (!q) return true;
    const haystack = [
      course.title,
      course.code,
      course.category,
      course.description,
      ...course.syllabus,
      ...course.skills,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function canAccessBatchMutation(
  userRole: string,
  userId: number,
  batchTeacherId: number | null,
): boolean {
  if (userRole === 'admin') return true;
  if (userRole === 'teacher' && batchTeacherId !== null && batchTeacherId === userId) {
    return true;
  }
  return false;
}

export function formatDurationLabel(duration: string | null | undefined): string {
  if (duration && duration.trim().length > 0) {
    return duration.trim();
  }
  return 'Confirmed at Admission';
}
