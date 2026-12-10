import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export const branches = pgTable('branches', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  address: text('address').notNull(),
  phone: text('phone').notNull(),
  timings: text('timings').notNull(),
  mapQuery: text('map_query').notNull(),
  isPrimary: boolean('is_primary').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').unique(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash'),
  role: text('role').notNull().default('student'), // 'admin' | 'teacher' | 'student'
  fullName: text('full_name').notNull(),
  phone: text('phone'),
  enrollmentNo: text('enrollment_no').unique(),
  branchId: integer('branch_id').references(() => branches.id, { onDelete: 'set null' }),
  avatarUrl: text('avatar_url'),
  bio: text('bio'),
  specialization: text('specialization'),
  isDemo: boolean('is_demo').default(false).notNull(),
  active: boolean('active').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const siteSettings = pgTable('site_settings', {
  id: serial('id').primaryKey(),
  key: text('key').notNull().unique(),
  value: text('value').notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const courses = pgTable('courses', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  code: text('code').notNull(),
  title: text('title').notNull(),
  category: text('category').notNull(),
  duration: text('duration'), // Strictly nullable: only displayed when supplied
  description: text('description').notNull(),
  syllabus: jsonb('syllabus').$type<string[]>().notNull().default([]),
  skills: jsonb('skills').$type<string[]>().notNull().default([]),
  imageUrl: text('image_url'),
  featured: boolean('featured').default(false).notNull(),
  sortOrder: integer('sort_order').default(0).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const batches = pgTable('batches', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  courseId: integer('course_id')
    .references(() => courses.id, { onDelete: 'cascade' })
    .notNull(),
  teacherId: integer('teacher_id').references(() => users.id, { onDelete: 'set null' }),
  branchId: integer('branch_id').references(() => branches.id, { onDelete: 'set null' }),
  schedule: text('schedule').notNull(),
  startDate: text('start_date').notNull(),
  status: text('status').notNull().default('active'), // 'active' | 'upcoming' | 'completed'
  isDemo: boolean('is_demo').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const enrollments = pgTable('enrollments', {
  id: serial('id').primaryKey(),
  studentId: integer('student_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  courseId: integer('course_id')
    .references(() => courses.id, { onDelete: 'cascade' })
    .notNull(),
  batchId: integer('batch_id').references(() => batches.id, { onDelete: 'set null' }),
  progressPercent: integer('progress_percent').default(0).notNull(),
  status: text('status').notNull().default('active'), // 'active' | 'completed' | 'paused'
  isDemo: boolean('is_demo').default(false).notNull(),
  enrolledAt: timestamp('enrolled_at').defaultNow().notNull(),
});

export const announcements = pgTable('announcements', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  content: text('content').notNull(),
  audience: text('audience').notNull().default('all'), // 'all' | 'students' | 'teachers' | 'batch'
  batchId: integer('batch_id').references(() => batches.id, { onDelete: 'set null' }),
  courseId: integer('course_id').references(() => courses.id, { onDelete: 'set null' }),
  priority: text('priority').notNull().default('normal'), // 'normal' | 'important'
  authorId: integer('author_id').references(() => users.id, { onDelete: 'set null' }),
  authorName: text('author_name').notNull(),
  isDemo: boolean('is_demo').default(false).notNull(),
  publishedAt: timestamp('published_at').defaultNow().notNull(),
});

export const studyMaterials = pgTable('study_materials', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description').notNull().default(''),
  courseId: integer('course_id')
    .references(() => courses.id, { onDelete: 'cascade' })
    .notNull(),
  batchId: integer('batch_id').references(() => batches.id, { onDelete: 'set null' }),
  fileUrl: text('file_url').notNull(),
  fileName: text('file_name').notNull(),
  fileType: text('file_type').notNull().default('PDF'),
  uploadedBy: integer('uploaded_by').references(() => users.id, { onDelete: 'set null' }),
  isDemo: boolean('is_demo').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const assignments = pgTable('assignments', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  courseId: integer('course_id')
    .references(() => courses.id, { onDelete: 'cascade' })
    .notNull(),
  batchId: integer('batch_id').references(() => batches.id, { onDelete: 'set null' }),
  dueDate: text('due_date').notNull(),
  maxMarks: integer('max_marks').default(100).notNull(),
  attachmentUrl: text('attachment_url'),
  createdBy: integer('created_by').references(() => users.id, { onDelete: 'set null' }),
  isDemo: boolean('is_demo').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const submissions = pgTable('submissions', {
  id: serial('id').primaryKey(),
  assignmentId: integer('assignment_id')
    .references(() => assignments.id, { onDelete: 'cascade' })
    .notNull(),
  studentId: integer('student_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  submissionText: text('submission_text').notNull().default(''),
  fileUrl: text('file_url'),
  fileName: text('file_name'),
  status: text('status').notNull().default('submitted'), // 'submitted' | 'reviewed'
  marksAwarded: integer('marks_awarded'),
  feedback: text('feedback'),
  submittedAt: timestamp('submitted_at').defaultNow().notNull(),
  reviewedAt: timestamp('reviewed_at'),
});

export const attendance = pgTable('attendance', {
  id: serial('id').primaryKey(),
  studentId: integer('student_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  batchId: integer('batch_id')
    .references(() => batches.id, { onDelete: 'cascade' })
    .notNull(),
  date: text('date').notNull(), // YYYY-MM-DD
  status: text('status').notNull(), // 'present' | 'absent' | 'late'
  remarks: text('remarks'),
  markedBy: integer('marked_by').references(() => users.id, { onDelete: 'set null' }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const exams = pgTable('exams', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  courseId: integer('course_id')
    .references(() => courses.id, { onDelete: 'cascade' })
    .notNull(),
  batchId: integer('batch_id').references(() => batches.id, { onDelete: 'set null' }),
  examDate: text('exam_date').notNull(),
  examTime: text('exam_time').notNull(),
  roomOrMode: text('room_or_mode').notNull().default('Main Computer Lab'),
  maxMarks: integer('max_marks').default(100).notNull(),
  instructions: text('instructions').default(''),
  isDemo: boolean('is_demo').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const examResults = pgTable('exam_results', {
  id: serial('id').primaryKey(),
  examId: integer('exam_id')
    .references(() => exams.id, { onDelete: 'cascade' })
    .notNull(),
  studentId: integer('student_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  marksObtained: integer('marks_obtained').notNull(),
  maxMarks: integer('max_marks').notNull().default(100),
  grade: text('grade').notNull(),
  remarks: text('remarks'),
  publishedAt: timestamp('published_at').defaultNow().notNull(),
});

export const certificates = pgTable('certificates', {
  id: serial('id').primaryKey(),
  certificateNo: text('certificate_no').notNull().unique(),
  studentId: integer('student_id').references(() => users.id, { onDelete: 'set null' }),
  studentName: text('student_name').notNull(),
  courseId: integer('course_id').references(() => courses.id, { onDelete: 'set null' }),
  courseTitle: text('course_title').notNull(),
  issueDate: text('issue_date').notNull(),
  grade: text('grade').notNull(),
  status: text('status').notNull().default('issued'), // 'issued' | 'revoked'
  isDemo: boolean('is_demo').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const enquiries = pgTable('enquiries', {
  id: serial('id').primaryKey(),
  fullName: text('full_name').notNull(),
  phone: text('phone').notNull(),
  email: text('email'),
  courseInterest: text('course_interest').notNull(),
  branchId: integer('branch_id').references(() => branches.id, { onDelete: 'set null' }),
  message: text('message').notNull().default(''),
  status: text('status').notNull().default('new'), // 'new' | 'contacted' | 'enrolled' | 'closed'
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const events = pgTable('events', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  eventDate: text('event_date').notNull(),
  eventTime: text('event_time').notNull(),
  location: text('location').notNull(),
  category: text('category').notNull().default('Workshop'),
  imageUrl: text('image_url'),
  isDemo: boolean('is_demo').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const galleryItems = pgTable('gallery_items', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  caption: text('caption').notNull().default(''),
  category: text('category').notNull().default('Campus & Labs'),
  imageUrl: text('image_url').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const facultyProfiles = pgTable('faculty_profiles', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id, { onDelete: 'set null' }),
  name: text('name').notNull(),
  designation: text('designation').notNull(),
  department: text('department').notNull(),
  qualification: text('qualification').notNull(),
  bio: text('bio').notNull(),
  photoUrl: text('photo_url'),
  sortOrder: integer('sort_order').default(0).notNull(),
  isDemo: boolean('is_demo').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const faqs = pgTable('faqs', {
  id: serial('id').primaryKey(),
  question: text('question').notNull(),
  answer: text('answer').notNull(),
  category: text('category').notNull().default('Admissions'),
  sortOrder: integer('sort_order').default(0).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const studentFeedback = pgTable('student_feedback', {
  id: serial('id').primaryKey(),
  studentName: text('student_name').notNull(),
  courseName: text('course_name').notNull(),
  rating: integer('rating').notNull().default(5),
  comment: text('comment').notNull(),
  approved: boolean('approved').default(false).notNull(),
  isDemo: boolean('is_demo').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const notifications = pgTable('notifications', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id, { onDelete: 'cascade' }),
  targetRole: text('target_role').notNull().default('all'), // 'all' | 'student' | 'teacher' | 'admin'
  title: text('title').notNull(),
  message: text('message').notNull(),
  category: text('category').notNull().default('general'),
  isRead: boolean('is_read').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
