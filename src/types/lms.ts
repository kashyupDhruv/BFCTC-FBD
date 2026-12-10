export type AppRoute =
  | { name: 'home' }
  | { name: 'about' }
  | { name: 'courses'; category?: string }
  | { name: 'course-detail'; slug: string }
  | { name: 'compare' }
  | { name: 'campus' }
  | { name: 'verify' }
  | { name: 'contact' };

export interface Branch {
  id: number;
  name: string;
  address: string;
  phone: string;
  timings: string;
  mapQuery: string;
  isPrimary: boolean;
}

export interface Course {
  id: number;
  slug: string;
  code: string;
  title: string;
  category: string;
  duration: string | null;
  description: string;
  syllabus: string[];
  skills: string[];
  imageUrl: string | null;
  featured: boolean;
  sortOrder: number;
}

export interface FacultyProfile {
  id: number;
  userId: number | null;
  name: string;
  designation: string;
  department: string;
  qualification: string;
  bio: string;
  photoUrl: string | null;
  sortOrder: number;
  isDemo: boolean;
}

export interface Announcement {
  id: number;
  title: string;
  content: string;
  audience: string;
  batchId: number | null;
  courseId: number | null;
  priority: string;
  authorName: string;
  isDemo: boolean;
  publishedAt: string;
}

export interface InstituteEvent {
  id: number;
  title: string;
  description: string;
  eventDate: string;
  eventTime: string;
  location: string;
  category: string;
  imageUrl: string | null;
  isDemo: boolean;
}

export interface GalleryItem {
  id: number;
  title: string;
  caption: string;
  category: string;
  imageUrl: string;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
  category: string;
  sortOrder: number;
}

export interface StudentFeedbackItem {
  id: number;
  studentName: string;
  courseName: string;
  rating: number;
  comment: string;
  approved: boolean;
  isDemo: boolean;
  createdAt: string;
}

export interface PublicBootstrapData {
  settings: Record<string, string>;
  branches: Branch[];
  courses: Course[];
  faculty: FacultyProfile[];
  announcements: Announcement[];
  events: InstituteEvent[];
  gallery: GalleryItem[];
  faqs: FaqItem[];
  feedback: StudentFeedbackItem[];
}

export interface PortalUser {
  id: number;
  email: string;
  role: 'admin' | 'teacher' | 'student';
  fullName: string;
  phone: string | null;
  enrollmentNo: string | null;
  branchId: number | null;
  avatarUrl: string | null;
  isDemo: boolean;
}

export interface PortalNotification {
  id: number;
  userId: number | null;
  targetRole: string;
  title: string;
  message: string;
  category: string;
  isRead: boolean;
  createdAt: string;
}

export const COURSE_CATEGORIES = [
  'All',
  'Computer & Accounting',
  'Career, Programming & Technology',
  'CAD & Engineering',
  'Creative Design',
] as const;

export const GENERATED_ASSETS = {
  logo: '/assets/rkt-logo.svg',
  heroLab: '/src/assets/images/hero_campus_lab_1796890294507.jpg',
  practicalLab: '/src/assets/images/practical_training_lab_1796890295424.jpg',
  cadStudio: '/src/assets/images/campus_cad_studio_1796890294981.jpg',
  seminarHall: '/src/assets/images/campus_seminar_hall_1796890295901.jpg',
  campusExterior: '/src/assets/images/campus_exterior_building_1796890296296.jpg',
  courseOfficeComputer: '/src/assets/images/course_office_computer_1796897039425.jpg',
  courseAccountingTally: '/src/assets/images/course_accounting_tally_1796897045446.jpg',
  courseFullstackCoding: '/src/assets/images/course_fullstack_coding_1796897039647.jpg',
  courseAiCyber: '/src/assets/images/course_ai_cyber_1796897042392.jpg',
  courseVideo3d: '/src/assets/images/course_video_3d_1796897044018.jpg',
  courseGraphicDesign: '/src/assets/images/course_graphic_design_1796897044104.jpg',
} as const;

export const COURSE_VISUALS: Record<string, { src: string; position?: string }> = {
  'cca-certificate-in-computer-application': {
    src: GENERATED_ASSETS.courseOfficeComputer,
    position: 'object-center',
  },
  'dca-diploma-in-computer-application': {
    src: GENERATED_ASSETS.practicalLab,
    position: 'object-center',
  },
  'tally-erp9-tally-prime': {
    src: GENERATED_ASSETS.courseAccountingTally,
    position: 'object-left',
  },
  'tally-gst-practical-accounting': {
    src: GENERATED_ASSETS.courseAccountingTally,
    position: 'object-right',
  },
  'aditsm-advanced-diploma-it-system-management': {
    src: GENERATED_ASSETS.seminarHall,
    position: 'object-center',
  },
  'adca-advanced-diploma-computer-application': {
    src: GENERATED_ASSETS.courseOfficeComputer,
    position: 'object-left',
  },
  'programming-and-logic': {
    src: GENERATED_ASSETS.courseFullstackCoding,
    position: 'object-left',
  },
  'web-designing': {
    src: GENERATED_ASSETS.courseGraphicDesign,
    position: 'object-center',
  },
  'web-development': {
    src: GENERATED_ASSETS.courseFullstackCoding,
    position: 'object-right',
  },
  'full-stack-development': {
    src: GENERATED_ASSETS.heroLab,
    position: 'object-center',
  },
  'artificial-intelligence': {
    src: GENERATED_ASSETS.courseAiCyber,
    position: 'object-right',
  },
  'cyber-security': {
    src: GENERATED_ASSETS.courseAiCyber,
    position: 'object-left',
  },
  'video-editing': {
    src: GENERATED_ASSETS.courseVideo3d,
    position: 'object-left',
  },
  '3d-animation': {
    src: GENERATED_ASSETS.courseVideo3d,
    position: 'object-right',
  },
  'autocad-2d-3d': {
    src: GENERATED_ASSETS.cadStudio,
    position: 'object-left',
  },
  solidworks: {
    src: GENERATED_ASSETS.cadStudio,
    position: 'object-center',
  },
  'unigraphics-nx': {
    src: GENERATED_ASSETS.cadStudio,
    position: 'object-right',
  },
  'graphic-designing': {
    src: GENERATED_ASSETS.courseGraphicDesign,
    position: 'object-center',
  },
};

export function getCourseVisual(course: Pick<Course, 'slug' | 'imageUrl'>): {
  src: string;
  position: string;
} {
  const mapped = COURSE_VISUALS[course.slug];
  if (mapped) {
    return {
      src: mapped.src,
      position: mapped.position || 'object-center',
    };
  }
  return {
    src: course.imageUrl || GENERATED_ASSETS.heroLab,
    position: 'object-center',
  };
}

