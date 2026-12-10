import { count, eq } from 'drizzle-orm';
import { db } from './index.ts';
import {
  announcements,
  assignments,
  attendance,
  batches,
  branches,
  certificates,
  courses,
  enrollments,
  events,
  examResults,
  exams,
  facultyProfiles,
  faqs,
  galleryItems,
  notifications,
  siteSettings,
  studentFeedback,
  studyMaterials,
  users,
} from './schema.ts';
import { hashPassword } from '../lib/security.ts';

let seedPromise: Promise<void> | null = null;
let seeded = false;

export const INITIAL_ASSETS = {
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
};

const COURSE_IMAGE_BY_SLUG: Record<string, string> = {
  'cca-certificate-in-computer-application': INITIAL_ASSETS.courseOfficeComputer,
  'dca-diploma-in-computer-application': INITIAL_ASSETS.practicalLab,
  'tally-erp9-tally-prime': INITIAL_ASSETS.courseAccountingTally,
  'tally-gst-practical-accounting': INITIAL_ASSETS.courseAccountingTally,
  'aditsm-advanced-diploma-it-system-management': INITIAL_ASSETS.seminarHall,
  'adca-advanced-diploma-computer-application': INITIAL_ASSETS.courseOfficeComputer,
  'programming-and-logic': INITIAL_ASSETS.courseFullstackCoding,
  'web-designing': INITIAL_ASSETS.courseGraphicDesign,
  'web-development': INITIAL_ASSETS.courseFullstackCoding,
  'full-stack-development': INITIAL_ASSETS.heroLab,
  'artificial-intelligence': INITIAL_ASSETS.courseAiCyber,
  'cyber-security': INITIAL_ASSETS.courseAiCyber,
  'video-editing': INITIAL_ASSETS.courseVideo3d,
  '3d-animation': INITIAL_ASSETS.courseVideo3d,
  'autocad-2d-3d': INITIAL_ASSETS.cadStudio,
  solidworks: INITIAL_ASSETS.cadStudio,
  'unigraphics-nx': INITIAL_ASSETS.cadStudio,
  'graphic-designing': INITIAL_ASSETS.courseGraphicDesign,
};

const INITIAL_SETTINGS: Record<string, string> = {
  instituteName: 'Bright Future Computer Training Centre',
  shortName: 'Bright Future Computer Training Centre',
  logoAffiliationLabel: 'Bright Future Computer Training Centre',
  logoUrl: INITIAL_ASSETS.logo,
  heroHeadline: 'Learn Today. Lead Tomorrow.',
  heroSubheadline:
    'Industry-aligned computer education, software engineering, accounting systems, CAD design, and applied digital labs across two modern campuses in Faridabad.',
  contactPhone: '+91 9992369151',
  whatsappNumber: '919992369151',
  contactEmail: 'rktiitm@gmail.com',
  aboutIntro:
    'Bright Future Computer Training Centre is a dedicated technology and vocational computer institute in Faridabad committed to practical, project-led computing education for students, job seekers, and working professionals.',
  vision:
    'To cultivate technically proficient, industry-ready graduates through disciplined hands-on computer education, ethical mentorship, and accessible modern laboratories.',
  mission:
    'Deliver structured computer literacy, accounting, full-stack software development, artificial intelligence, cybersecurity, CAD engineering, and creative design curricula backed by individual workstation practice and transparent assessment.',
  philosophy:
    'Every concept taught in class is immediately applied on live workstations. We prioritize foundational clarity, structured assignments, regular evaluations, and continuous instructor feedback over rote theory.',
  teachingMethodology:
    'Instructor-led studio demonstrations paired with dedicated lab practice sessions, weekly coding and drafting exercises, periodic practical exams, and direct doubt-resolution mentorship.',
  practicalApproach:
    'Small batch sizes with one-student-one-workstation access, real-world project portfolios, accounting case studies, mechanical CAD assemblies, and deployment workflows.',
  infrastructure:
    'Modern computer laboratories equipped with dual-display development and CAD workstations, licensed training software environments, high-speed internet connectivity, and an interactive seminar room.',
  facultySupport:
    'Dedicated domain instructors guide learners from foundational computer applications through advanced software architecture, practical lab reviews, and exam preparation.',
  certificationsJson: JSON.stringify([
    'ISO 9001:2015 Certified (as represented in institute materials)',
    'Ministry of MSME, Government of India (as represented in institute materials)',
    'Registered under Public Trust & Society Act, Government of India (NCT Delhi)',
  ]),
  socialLinksJson: JSON.stringify({
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
    linkedin: 'https://linkedin.com',
  }),
};

const TALLY_SHARED_SYLLABUS: string[] = [
  'Introduction to Accounting Software',
  'Company Creation',
  'Ledger Creation',
  'Group Creation',
  'Voucher Entry',
  'Sales Entry',
  'Purchase Entry',
  'Receipt, Payment & Contra',
  'Credit Note / Debit Note',
  'Inventory Management',
  'Stock Items & Units',
  'GST Billing',
  'GST Reports',
  'Profit & Loss Account',
  'Balance Sheet',
  'Backup & Restore',
];

const ALL_18_COURSES = [
  // A. Computer & Accounting Courses (6 courses — updated with official reference poster durations, descriptions, and syllabi)
  {
    slug: 'cca-certificate-in-computer-application',
    code: 'CCA',
    title: 'CCA – Certificate in Computer Application',
    category: 'Computer & Accounting',
    duration: '3 Months',
    description:
      'Foundational 3-month certificate programme in computer applications covering desktop essentials, MS Word, MS Excel, Advance Excel, and PowerPoint.',
    syllabus: [
      'MS Paint',
      'NotePad',
      'WordPad',
      'MS Word',
      'MS Excel',
      'Advance Excel',
      'PowerPoint',
    ],
    skills: ['MS Office', 'Advance Excel', 'Presentations', 'Office Productivity'],
    imageUrl: INITIAL_ASSETS.practicalLab,
    featured: false,
    sortOrder: 1,
  },
  {
    slug: 'dca-diploma-in-computer-application',
    code: 'DCA',
    title: 'DCA – Diploma in Computer Application',
    category: 'Computer & Accounting',
    duration: '6 Months',
    description: 'Basic Computer + Tally ERP-9 with GST.',
    syllabus: [
      'Basic Computer Fundamentals',
      'MS Paint, NotePad, WordPad',
      'MS Word',
      'MS Excel',
      'PowerPoint',
      'Tally ERP-9',
      'Company, Ledger & Voucher Entry',
      'Sales, Purchase & Inventory',
      'GST Billing & Reports',
    ],
    skills: ['Basic Computer Fundamentals', 'MS Office', 'Tally ERP-9', 'GST Billing & Reports'],
    imageUrl: INITIAL_ASSETS.practicalLab,
    featured: true,
    sortOrder: 2,
  },
  {
    slug: 'tally-erp9-tally-prime',
    code: 'TALLY',
    title: 'Tally – Tally ERP-9 / Tally Prime',
    category: 'Computer & Accounting',
    duration: null,
    description: 'Practical Accounting, Billing & GST Training.',
    syllabus: TALLY_SHARED_SYLLABUS,
    skills: ['Tally ERP-9', 'Tally Prime', 'Voucher & Inventory Management', 'GST Billing & Reports'],
    imageUrl: INITIAL_ASSETS.practicalLab,
    featured: false,
    sortOrder: 3,
  },
  {
    slug: 'tally-gst-practical-accounting',
    code: 'TALLY-GST',
    title: 'Tally GST – Practical Accounting, Billing & GST Training',
    category: 'Computer & Accounting',
    duration: null,
    description: 'Practical Accounting, Billing & GST Training.',
    syllabus: TALLY_SHARED_SYLLABUS,
    skills: ['Practical Accounting', 'Inventory & Billing', 'GST Compliance', 'Financial Reporting'],
    imageUrl: INITIAL_ASSETS.practicalLab,
    featured: true,
    sortOrder: 4,
  },
  {
    slug: 'aditsm-advanced-diploma-it-system-management',
    code: 'ADITSM',
    title: 'ADITSM – Advanced Diploma in Information Technology & System Management',
    category: 'Computer & Accounting',
    duration: '18 Months',
    description:
      'Advanced diploma programme covering Basic Computer, Advance Excel, Tally ERP-9, Web Designing (HTML + CSS), Photoshop, Publisher, Hindi & English Typing, Hardware, Internet, Windows Installation, and Personality Development.',
    syllabus: [
      'Basic Computer',
      'Advance Excel',
      'Tally ERP-9',
      'Web Designing (HTML + CSS)',
      'Photoshop',
      'Publisher',
      'Hindi Typing',
      'English Typing',
      'Hardware',
      'Internet',
      'Windows Installation',
      'Personality Development',
    ],
    skills: ['Advance Excel & Tally ERP-9', 'Web Designing & Photoshop', 'Hindi & English Typing', 'Hardware & Windows Installation'],
    imageUrl: INITIAL_ASSETS.heroLab,
    featured: false,
    sortOrder: 5,
  },
  {
    slug: 'adca-advanced-diploma-computer-application',
    code: 'ADCA',
    title: 'ADCA – Advanced Diploma in Computer Application',
    category: 'Computer & Accounting',
    duration: '12 Months',
    description: 'Basic + Tally ERP-9 + Web Designing + Typing.',
    syllabus: [
      'Basic Computer',
      'MS Word, Excel & PowerPoint',
      'Tally ERP-9',
      'GST, Inventory & Reports',
      'Web Designing (HTML + CSS)',
      'English Typing',
    ],
    skills: ['MS Office', 'Tally ERP-9 & GST', 'Web Designing (HTML + CSS)', 'English Typing'],
    imageUrl: INITIAL_ASSETS.heroLab,
    featured: true,
    sortOrder: 6,
  },

  // B. Career, Programming & Technology Courses (8 courses — exact durations and syllabi)
  {
    slug: 'programming-and-logic',
    code: 'PROG-06',
    title: 'Programming & Logic',
    category: 'Career, Programming & Technology',
    duration: '6 Months',
    description:
      'Build strong algorithmic thinking and software engineering fundamentals from core programming syntax through data structures and object-oriented problem solving.',
    syllabus: [
      'Programming Basics',
      'Logic Building',
      'Data Structures',
      'OOP (Object Oriented Programming)',
      'Problem Solving',
    ],
    skills: ['Algorithmic Logic', 'Data Structures', 'Object-Oriented Design', 'Structured Debugging'],
    imageUrl: INITIAL_ASSETS.heroLab,
    featured: false,
    sortOrder: 7,
  },
  {
    slug: 'web-designing',
    code: 'WEBD-06',
    title: 'Web Designing',
    category: 'Career, Programming & Technology',
    duration: '6 Months',
    description:
      'Master modern front-end layout craft, responsive systems, visual hierarchy, and interface prototyping from wireframes in Figma to production HTML & CSS.',
    syllabus: ['HTML', 'CSS', 'Responsive Design', 'UI/UX', 'Bootstrap', 'Figma'],
    skills: ['Semantic HTML & CSS', 'Responsive Layouts', 'UI/UX Prototyping', 'Figma & Bootstrap'],
    imageUrl: INITIAL_ASSETS.practicalLab,
    featured: false,
    sortOrder: 8,
  },
  {
    slug: 'web-development',
    code: 'WDEV-06',
    title: 'Web Development',
    category: 'Career, Programming & Technology',
    duration: '6 Months',
    description:
      'End-to-end dynamic web application engineering covering client interfaces, server architecture, REST APIs, relational databases, authentication, and live deployment.',
    syllabus: ['Frontend', 'Backend', 'APIs', 'Database', 'Authentication', 'Deployment'],
    skills: ['Web Architecture', 'REST APIs', 'Database Integration', 'Secure Auth & Deployment'],
    imageUrl: INITIAL_ASSETS.heroLab,
    featured: false,
    sortOrder: 9,
  },
  {
    slug: 'full-stack-development',
    code: 'FSD-12',
    title: 'Full Stack Development',
    category: 'Career, Programming & Technology',
    duration: '12 Months',
    description:
      'Comprehensive 12-month software engineering programme specializing in React.js frontends, Node.js backends, databases, APIs, authentication, and production deployment.',
    syllabus: [
      'Frontend',
      'React.js',
      'Backend',
      'Node.js',
      'Database',
      'APIs',
      'Authentication',
      'Deployment',
    ],
    skills: ['React.js', 'Node.js', 'Full-Stack APIs', 'Database Design', 'Production Deployment'],
    imageUrl: INITIAL_ASSETS.heroLab,
    featured: true,
    sortOrder: 10,
  },
  {
    slug: 'artificial-intelligence',
    code: 'AI-06',
    title: 'Artificial Intelligence',
    category: 'Career, Programming & Technology',
    duration: '6 Months',
    description:
      'Applied artificial intelligence training spanning Python programming, data analysis, machine learning, deep learning architectures, generative AI, and prompt engineering.',
    syllabus: [
      'Python',
      'Data Analysis',
      'Machine Learning',
      'Deep Learning',
      'Generative AI',
      'Prompt Engineering',
    ],
    skills: ['Python & Data Analysis', 'Machine Learning', 'Deep Learning', 'Generative AI Systems'],
    imageUrl: INITIAL_ASSETS.seminarHall,
    featured: true,
    sortOrder: 11,
  },
  {
    slug: 'cyber-security',
    code: 'CYBER-18',
    title: 'Cyber Security',
    category: 'Career, Programming & Technology',
    duration: '18 Months',
    description:
      'Intensive 18-month defensive and offensive security curriculum covering networking, Linux systems, ethical hacking methodologies, web security, cryptography, and digital forensics.',
    syllabus: [
      'Networking',
      'Linux',
      'Ethical Hacking',
      'Web Security',
      'Cryptography',
      'Digital Forensics',
    ],
    skills: ['Network Security', 'Linux Administration', 'Ethical Hacking', 'Web Security & Forensics'],
    imageUrl: INITIAL_ASSETS.heroLab,
    featured: true,
    sortOrder: 12,
  },
  {
    slug: 'video-editing',
    code: 'VID-06',
    title: 'Video Editing',
    category: 'Career, Programming & Technology',
    duration: '6 Months',
    description:
      'Post-production video editing and motion storytelling programme from precision cutting and audio mixing to color grading, motion graphics, and AI-assisted video workflows.',
    syllabus: [
      'Cutting & Trimming',
      'Transitions',
      'Audio Editing',
      'Color Grading',
      'Motion Graphics',
      'AI Video Tools',
    ],
    skills: ['Non-Linear Editing', 'Audio Post-Production', 'Color Grading', 'Motion Graphics'],
    imageUrl: INITIAL_ASSETS.campusExterior,
    featured: false,
    sortOrder: 13,
  },
  {
    slug: '3d-animation',
    code: 'ANIM-12',
    title: '3D Animation',
    category: 'Career, Programming & Technology',
    duration: '12 Months',
    description:
      'Complete 12-month 3D production pipeline covering geometric modeling, procedural texturing, scene lighting, character rigging, keyframe animation, and final rendering.',
    syllabus: ['Modeling', 'Texturing', 'Lighting', 'Rigging', 'Animation', 'Rendering'],
    skills: ['3D Asset Modeling', 'Texturing & Lighting', 'Character Rigging', 'Animation & Rendering'],
    imageUrl: INITIAL_ASSETS.cadStudio,
    featured: false,
    sortOrder: 14,
  },

  // C. CAD & Engineering Courses (3 courses — duration null, exact syllabi)
  {
    slug: 'autocad-2d-3d',
    code: 'AUTOCAD',
    title: 'AutoCAD – 2D / 3D',
    category: 'CAD & Engineering',
    duration: null,
    description:
      'Technical drafting and precision CAD training covering 2D engineering drawings, isometric projection techniques, and 3D solid modeling.',
    syllabus: ['2D Drafting', 'Isometric Drawing', '3D Modeling'],
    skills: ['2D Technical Drafting', 'Isometric Views', '3D Solid Modeling'],
    imageUrl: INITIAL_ASSETS.cadStudio,
    featured: false,
    sortOrder: 15,
  },
  {
    slug: 'solidworks',
    code: 'SOLIDWORKS',
    title: 'SolidWorks',
    category: 'CAD & Engineering',
    duration: null,
    description:
      'Mechanical product design and industrial CAD curriculum covering parametric 3D modelling, advanced surfacing, multi-part assemblies, sheet metal, and weldment structures.',
    syllabus: ['3D Modelling', 'Surface', 'Assembly', 'Sheet Metal', 'Weldments'],
    skills: ['Parametric 3D Modelling', 'Surface Design', 'Mechanical Assemblies', 'Sheet Metal & Weldments'],
    imageUrl: INITIAL_ASSETS.cadStudio,
    featured: true,
    sortOrder: 16,
  },
  {
    slug: 'unigraphics-nx',
    code: 'UG-NX',
    title: 'Unigraphics NX',
    category: 'CAD & Engineering',
    duration: null,
    description:
      'Advanced industrial CAD and mold engineering programme covering 3D modelling, surfacing, complex assemblies, sheet metal, motion simulation, injection mold, and manual mold design.',
    syllabus: [
      '3D Modelling',
      'Surface',
      'Assembly',
      'Sheet Metal',
      'Motion',
      'Injection Mold',
      'Manual Mold',
    ],
    skills: ['NX 3D & Surfacing', 'Motion Simulation', 'Injection & Manual Mold Design'],
    imageUrl: INITIAL_ASSETS.cadStudio,
    featured: false,
    sortOrder: 17,
  },

  // D. Creative Design Course (1 course — duration null, exact syllabus)
  {
    slug: 'graphic-designing',
    code: 'GDES',
    title: 'Graphic Designing',
    category: 'Creative Design',
    duration: null,
    description:
      'Visual communication and digital brand design training covering raster imaging, vector illustration, interface layout in Figma, and executive presentation design.',
    syllabus: ['Photoshop', 'Illustrator', 'Figma', 'PowerPoint'],
    skills: ['Adobe Photoshop', 'Vector Illustration', 'Figma Layouts', 'Presentation Design'],
    imageUrl: INITIAL_ASSETS.seminarHall,
    featured: false,
    sortOrder: 18,
  },
];

async function runSeed(): Promise<void> {
  const [{ value: courseCount }] = await db.select({ value: count() }).from(courses);
  if (courseCount > 0) {
    // Idempotently update existing Computer & Accounting courses whose syllabi were previously empty
    const posterSlugs = new Set([
      'cca-certificate-in-computer-application',
      'dca-diploma-in-computer-application',
      'tally-erp9-tally-prime',
      'tally-gst-practical-accounting',
      'aditsm-advanced-diploma-it-system-management',
      'adca-advanced-diploma-computer-application',
    ]);
    for (const item of ALL_18_COURSES) {
      if (!posterSlugs.has(item.slug)) continue;
      const [existing] = await db
        .select({ id: courses.id, syllabus: courses.syllabus })
        .from(courses)
        .where(eq(courses.slug, item.slug))
        .limit(1);
      if (existing && (!Array.isArray(existing.syllabus) || existing.syllabus.length === 0)) {
        await db
          .update(courses)
          .set({
            duration: item.duration,
            description: item.description,
            syllabus: item.syllabus,
            skills: item.skills,
            updatedAt: new Date(),
          })
          .where(eq(courses.id, existing.id));
      }
    }
    // Sync uploaded logo, institution name, contact phone, course cover images, and updated hero headline
    const syncedSettings: Array<[string, string]> = [
      ['logoUrl', INITIAL_ASSETS.logo],
      ['instituteName', 'Bright Future Computer Training Centre'],
      ['shortName', 'Bright Future Computer Training Centre'],
      ['logoAffiliationLabel', 'Bright Future Computer Training Centre'],
      ['contactPhone', '+91 9992369151'],
      ['whatsappNumber', '919992369151'],
      ['contactEmail', 'rktiitm@gmail.com'],
      ['aboutIntro', INITIAL_SETTINGS.aboutIntro],
      ['heroHeadline', 'Learn Today. Lead Tomorrow.'],
    ];
    for (const [key, value] of syncedSettings) {
      await db
        .insert(siteSettings)
        .values({ key, value, updatedAt: new Date() })
        .onConflictDoUpdate({
          target: siteSettings.key,
          set: { value, updatedAt: new Date() },
        });
    }
    await db
      .update(branches)
      .set({ phone: '+91 9992369151' })
      .where(eq(branches.phone, '+91 9643117042'));
    for (const [slug, imageUrl] of Object.entries(COURSE_IMAGE_BY_SLUG)) {
      await db
        .update(courses)
        .set({ imageUrl, updatedAt: new Date() })
        .where(eq(courses.slug, slug));
    }
    const existingFaqs = await db.select().from(faqs);
    for (const row of existingFaqs) {
      if (row.answer.includes('9643117042')) {
        await db
          .update(faqs)
          .set({ answer: row.answer.replaceAll('9643117042', '9992369151') })
          .where(eq(faqs.id, row.id));
      }
    }
    seeded = true;
    return;
  }

  console.log('Seeding Bright Future Computer Training Centre initial database records...');

  // 1. Site Settings
  for (const [key, value] of Object.entries(INITIAL_SETTINGS)) {
    await db
      .insert(siteSettings)
      .values({ key, value })
      .onConflictDoNothing({ target: siteSettings.key });
  }

  // 2. Verified Branches
  const insertedBranches = await db
    .insert(branches)
    .values([
      {
        name: 'Branch 1 – Sanjay Colony (Main Campus)',
        address: 'Sanjay Colony Sector 23, Main Sohna Road, Near Lal Kothi, N.I.T. Faridabad',
        phone: '+91 9992369151',
        timings: 'Monday – Saturday · 8:00 AM – 8:00 PM',
        mapQuery: 'Sanjay Colony Sector 23, Main Sohna Road, Near Lal Kothi, NIT Faridabad, Haryana, India',
        isPrimary: true,
      },
      {
        name: 'Branch 2 – Jeewan Nagar Campus',
        address: 'Jeewan Nagar Part-2, Near Chandila School, Faridabad',
        phone: '+91 9992369151',
        timings: 'Monday – Saturday · 8:30 AM – 7:30 PM',
        mapQuery: 'Jeewan Nagar Part 2, Near Chandila School, Faridabad, Haryana, India',
        isPrimary: false,
      },
    ])
    .returning();

  const branch1 = insertedBranches[0];
  const branch2 = insertedBranches[1];

  // 3. All 18 Courses
  const insertedCourses = await db.insert(courses).values(ALL_18_COURSES).returning();
  const fullStackCourse = insertedCourses.find((c) => c.slug === 'full-stack-development')!;
  const aiCourse = insertedCourses.find((c) => c.slug === 'artificial-intelligence')!;
  const solidWorksCourse = insertedCourses.find((c) => c.slug === 'solidworks')!;

  // 4. Clearly-Marked Demonstration Portal Accounts (scrypt-hashed passwords)
  const insertedUsers = await db
    .insert(users)
    .values([
      {
        email: 'rktiitm@gmail.com',
        passwordHash: hashPassword('BrightAdmin@2026'),
        role: 'admin',
        fullName: 'Institute Administrator (Demo)',
        phone: '+91 9992369151',
        branchId: branch1.id,
        bio: 'Demonstration administrator account for managing courses, students, faculty, announcements, and website content.',
        isDemo: true,
        active: true,
      },
      {
        email: 'teacher@brightfuture.edu.in',
        passwordHash: hashPassword('BrightTeacher@2026'),
        role: 'teacher',
        fullName: 'Rajesh Verma (Demo Faculty)',
        phone: '+91 9992369151',
        branchId: branch1.id,
        specialization: 'Full Stack Development & Artificial Intelligence',
        bio: 'Senior Technical Instructor (Demonstration Account) mentoring software engineering and Python cohorts.',
        isDemo: true,
        active: true,
      },
      {
        email: 'student@brightfuture.edu.in',
        passwordHash: hashPassword('BrightStudent@2026'),
        role: 'student',
        fullName: 'Aarav Singh (Demo Student)',
        phone: '+91 9810000101',
        enrollmentNo: 'BF-2026-DEMO-01',
        branchId: branch1.id,
        bio: 'Demonstration student account enrolled in Full Stack Development and Artificial Intelligence.',
        isDemo: true,
        active: true,
      },
    ])
    .returning();

  const demoAdmin = insertedUsers[0];
  const demoTeacher = insertedUsers[1];
  const demoStudent = insertedUsers[2];

  // 5. Faculty Profiles (clearly marked as demo until Admin updates with real faculty)
  await db.insert(facultyProfiles).values([
    {
      userId: demoTeacher.id,
      name: 'Rajesh Verma',
      designation: 'Senior Instructor – Software Engineering',
      department: 'Career, Programming & Technology',
      qualification: 'M.C.A. · Full Stack & Python Systems',
      bio: 'Leads practical project laboratories in React.js, Node.js, database architecture, and applied machine learning. (Demonstration Profile — editable in Admin Panel)',
      sortOrder: 1,
      isDemo: true,
    },
    {
      name: 'Meenakshi Rawat',
      designation: 'Lead Trainer – Accounting & Tally GST',
      department: 'Computer & Accounting',
      qualification: 'M.Com · Tally Prime & Commercial GST',
      bio: 'Guides learners through live vouchers, inventory systems, statutory GST filings, and office computing applications. (Demonstration Profile — editable in Admin Panel)',
      sortOrder: 2,
      isDemo: true,
    },
    {
      name: 'Sandeep Chauhan',
      designation: 'CAD & Mechanical Design Specialist',
      department: 'CAD & Engineering',
      qualification: 'B.Tech Mechanical · SolidWorks & Unigraphics NX',
      bio: 'Mentors engineering students on parametric 3D modelling, sheet metal assemblies, and industrial mold workflows. (Demonstration Profile — editable in Admin Panel)',
      sortOrder: 3,
      isDemo: true,
    },
  ]);

  // 6. Demo Batches
  const insertedBatches = await db
    .insert(batches)
    .values([
      {
        name: 'FSD-Morning-2026 (Demo Batch)',
        courseId: fullStackCourse.id,
        teacherId: demoTeacher.id,
        branchId: branch1.id,
        schedule: 'Mon – Fri · 10:00 AM – 12:00 PM',
        startDate: '2026-09-01',
        status: 'active',
        isDemo: true,
      },
      {
        name: 'AI-Afternoon-2026 (Demo Batch)',
        courseId: aiCourse.id,
        teacherId: demoTeacher.id,
        branchId: branch2.id,
        schedule: 'Mon, Wed, Fri · 3:00 PM – 5:00 PM',
        startDate: '2026-10-05',
        status: 'active',
        isDemo: true,
      },
      {
        name: 'CAD-Evening-2026 (Demo Batch)',
        courseId: solidWorksCourse.id,
        teacherId: demoTeacher.id,
        branchId: branch1.id,
        schedule: 'Tue, Thu, Sat · 5:00 PM – 7:00 PM',
        startDate: '2026-11-01',
        status: 'upcoming',
        isDemo: true,
      },
    ])
    .returning();

  const fsdBatch = insertedBatches[0];
  const aiBatch = insertedBatches[1];

  // 7. Demo Enrollments
  await db.insert(enrollments).values([
    {
      studentId: demoStudent.id,
      courseId: fullStackCourse.id,
      batchId: fsdBatch.id,
      progressPercent: 65,
      status: 'active',
      isDemo: true,
    },
    {
      studentId: demoStudent.id,
      courseId: aiCourse.id,
      batchId: aiBatch.id,
      progressPercent: 35,
      status: 'active',
      isDemo: true,
    },
  ]);

  // 8. Announcements (demo)
  await db.insert(announcements).values([
    {
      title: 'Practical Lab Assessment Schedule – Winter Term',
      content:
        'All enrolled batches at Sanjay Colony Sector 23 and Jeewan Nagar Part-2 will complete practical lab evaluations during the third week of this month. Bring your project workbook and student enrollment ID.',
      audience: 'all',
      priority: 'important',
      authorId: demoAdmin.id,
      authorName: 'Institute Administration',
      isDemo: true,
    },
    {
      title: 'React.js & REST API Project Milestone Review',
      content:
        'Full Stack Development students in FSD-Morning-2026 should upload their API schema document via the Student Portal Assignments tab before Friday.',
      audience: 'students',
      batchId: fsdBatch.id,
      courseId: fullStackCourse.id,
      priority: 'normal',
      authorId: demoTeacher.id,
      authorName: demoTeacher.fullName,
      isDemo: true,
    },
  ]);

  // 9. Study Materials (demo)
  await db.insert(studyMaterials).values([
    {
      title: 'Node.js & Relational Database Fundamentals Handbook',
      description: 'Lab guide covering Express routing, PostgreSQL normalization, and REST API design.',
      courseId: fullStackCourse.id,
      batchId: fsdBatch.id,
      fileUrl: '/api/public/sample-handbook/fsd-lab-guide.txt',
      fileName: 'FSD_Lab_Guide_Module4.txt',
      fileType: 'Guide',
      uploadedBy: demoTeacher.id,
      isDemo: true,
    },
    {
      title: 'Python Data Analysis & Prompt Engineering Workbook',
      description: 'Structured exercises for Python data structures, Pandas summaries, and prompt templates.',
      courseId: aiCourse.id,
      batchId: aiBatch.id,
      fileUrl: '/api/public/sample-handbook/ai-workbook.txt',
      fileName: 'AI_Python_Workbook.txt',
      fileType: 'Workbook',
      uploadedBy: demoTeacher.id,
      isDemo: true,
    },
  ]);

  // 10. Assignments (demo)
  await db.insert(assignments).values([
    {
      title: 'Build a Responsive REST API & Authentication Flow',
      description:
        'Design a clean REST API with input validation and document endpoints for user registration, login, and protected profile retrieval.',
      courseId: fullStackCourse.id,
      batchId: fsdBatch.id,
      dueDate: '2026-12-22',
      maxMarks: 100,
      createdBy: demoTeacher.id,
      isDemo: true,
    },
    {
      title: 'Exploratory Data Summary Notebook in Python',
      description:
        'Clean a CSV dataset using Python and summarize key statistical distributions with clear commentary.',
      courseId: aiCourse.id,
      batchId: aiBatch.id,
      dueDate: '2026-12-28',
      maxMarks: 50,
      createdBy: demoTeacher.id,
      isDemo: true,
    },
  ]);

  // 11. Attendance (demo)
  await db.insert(attendance).values([
    { studentId: demoStudent.id, batchId: fsdBatch.id, date: '2026-12-01', status: 'present', markedBy: demoTeacher.id },
    { studentId: demoStudent.id, batchId: fsdBatch.id, date: '2026-12-03', status: 'present', markedBy: demoTeacher.id },
    { studentId: demoStudent.id, batchId: fsdBatch.id, date: '2026-12-05', status: 'late', remarks: 'Arrived 10 mins late', markedBy: demoTeacher.id },
    { studentId: demoStudent.id, batchId: fsdBatch.id, date: '2026-12-07', status: 'present', markedBy: demoTeacher.id },
    { studentId: demoStudent.id, batchId: fsdBatch.id, date: '2026-12-09', status: 'absent', remarks: 'Medical leave', markedBy: demoTeacher.id },
  ]);

  // 12. Exams & Results (demo)
  const insertedExams = await db
    .insert(exams)
    .values([
      {
        title: 'Mid-Term Practical: Frontend & React Architecture',
        courseId: fullStackCourse.id,
        batchId: fsdBatch.id,
        examDate: '2026-11-20',
        examTime: '10:30 AM – 12:30 PM',
        roomOrMode: 'Lab 1 – Sanjay Colony Campus',
        maxMarks: 100,
        instructions: 'Bring student ID card. Practical machine test + viva.',
        isDemo: true,
      },
      {
        title: 'Upcoming Practical Assessment: Backend APIs & SQL',
        courseId: fullStackCourse.id,
        batchId: fsdBatch.id,
        examDate: '2026-12-24',
        examTime: '10:00 AM – 12:00 PM',
        roomOrMode: 'Lab 1 – Sanjay Colony Campus',
        maxMarks: 100,
        instructions: 'Closed-network lab assessment on Node.js and PostgreSQL.',
        isDemo: true,
      },
    ])
    .returning();

  await db.insert(examResults).values([
    {
      examId: insertedExams[0].id,
      studentId: demoStudent.id,
      marksObtained: 86,
      maxMarks: 100,
      grade: 'A',
      remarks: 'Strong component structure and clean responsive layout. (Demo Result)',
    },
  ]);

  // 13. Demo Certificate for Verification
  await db.insert(certificates).values([
    {
      certificateNo: 'BF-2026-DEMO-001',
      studentId: demoStudent.id,
      studentName: 'Aarav Singh (Demonstration Record)',
      courseId: fullStackCourse.id,
      courseTitle: 'Web Designing – 6 Months',
      issueDate: '2026-08-15',
      grade: 'A+',
      status: 'issued',
      isDemo: true,
    },
  ]);

  // 14. Events & Seminars (demo)
  await db.insert(events).values([
    {
      title: 'Hands-On Generative AI & Prompt Engineering Seminar',
      description:
        'An open technical seminar exploring structured prompting, Python automation pipelines, and responsible AI applications for students.',
      eventDate: '2026-12-19',
      eventTime: '11:00 AM – 1:30 PM',
      location: 'Seminar Hall · Sanjay Colony Sector 23 Campus',
      category: 'Seminar',
      imageUrl: INITIAL_ASSETS.seminarHall,
      isDemo: true,
    },
    {
      title: 'CAD Assembly & Industrial Drafting Workshop',
      description:
        'Live workstation walkthrough of SolidWorks sheet metal assemblies and Unigraphics NX surface modeling fundamentals.',
      eventDate: '2026-12-27',
      eventTime: '2:30 PM – 5:00 PM',
      location: 'CAD Studio · Jeewan Nagar Part-2 Campus',
      category: 'Workshop',
      imageUrl: INITIAL_ASSETS.cadStudio,
      isDemo: true,
    },
  ]);

  // 15. Photo Gallery
  await db.insert(galleryItems).values([
    {
      title: 'Main Computer Engineering Laboratory',
      caption: 'Dedicated dual-monitor workstations for software development and full-stack cohorts.',
      category: 'Computer Labs',
      imageUrl: INITIAL_ASSETS.heroLab,
    },
    {
      title: 'Guided Practical Mentorship',
      caption: 'One-on-one code reviews and architecture walkthroughs with faculty mentors.',
      category: 'Practical Training',
      imageUrl: INITIAL_ASSETS.practicalLab,
    },
    {
      title: 'CAD & 3D Engineering Workstation Studio',
      caption: 'Calibrated workstations for AutoCAD, SolidWorks, Unigraphics NX, and 3D Animation.',
      category: 'CAD & Design',
      imageUrl: INITIAL_ASSETS.cadStudio,
    },
    {
      title: 'Technical Seminar & Workshop Auditorium',
      caption: 'Interactive seminar space for guest sessions, project presentations, and career guidance.',
      category: 'Seminars',
      imageUrl: INITIAL_ASSETS.seminarHall,
    },
    {
      title: 'Institute Campus Environment',
      caption: 'Modern academic learning environment built for focused technical study.',
      category: 'Campus',
      imageUrl: INITIAL_ASSETS.campusExterior,
    },
  ]);

  // 16. FAQs
  await db.insert(faqs).values([
    {
      question: 'How do I enroll in a course at Bright Future Computer Training Centre?',
      answer:
        'Submit an online admission enquiry through our website, call +91 9992369151, or visit either our Sanjay Colony Sector 23 or Jeewan Nagar Part-2 campus for counselling and batch scheduling.',
      category: 'Admissions',
      sortOrder: 1,
    },
    {
      question: 'How are course durations and fee structures confirmed?',
      answer:
        'Durations for career technology tracks (6, 12, and 18 months) are listed directly on their course pages. For Computer & Accounting, CAD, and Creative Design tracks, exact batch schedules and fee details are shared transparently during campus counselling.',
      category: 'Courses',
      sortOrder: 2,
    },
    {
      question: 'Does every enrolled student receive access to the online Student Portal?',
      answer:
        'Yes. Upon admission, the administration creates an individual Student Portal account with your enrollment number so you can track attendance, study materials, assignments, exam schedules, results, and certificates.',
      category: 'Student Portal',
      sortOrder: 3,
    },
    {
      question: 'How can employers or students verify a Bright Future certificate?',
      answer:
        'Open the Verify Certificate page from the website navigation or footer and enter the unique Certificate Number printed on the document to confirm authenticity directly against our database.',
      category: 'Certificates',
      sortOrder: 4,
    },
    {
      question: 'Do students get dedicated computers for practical lab sessions?',
      answer:
        'Yes. Practical training is at the core of our curriculum—each learner practices on an individual workstation during scheduled lab hours under instructor supervision.',
      category: 'Training',
      sortOrder: 5,
    },
  ]);

  // 17. Notifications (demo)
  await db.insert(notifications).values([
    {
      userId: demoStudent.id,
      targetRole: 'student',
      title: 'New Assignment Published',
      message: 'Build a Responsive REST API & Authentication Flow is due on 2026-12-22.',
      category: 'assignment',
      isRead: false,
    },
    {
      userId: null,
      targetRole: 'all',
      title: 'Winter Practical Assessments Announced',
      message: 'Check the Announcements board for lab assessment dates and campus reporting instructions.',
      category: 'announcement',
      isRead: false,
    },
  ]);

  // 18. Student Feedback (1 clearly labeled demonstration entry — no fake unlabelled testimonials!)
  await db.insert(studentFeedback).values([
    {
      studentName: 'Aarav Singh (Demonstration Sample)',
      courseName: 'Full Stack Development',
      rating: 5,
      comment:
        'This is a clearly labeled demonstration entry showing how verified student feedback appears once submitted and approved by the institute administrator.',
      approved: true,
      isDemo: true,
    },
  ]);

  seeded = true;
}

export async function ensureSeeded(): Promise<void> {
  if (seeded) return;
  if (!seedPromise) {
    seedPromise = runSeed().catch((err) => {
      seedPromise = null;
      throw err;
    });
  }
  return seedPromise;
}
