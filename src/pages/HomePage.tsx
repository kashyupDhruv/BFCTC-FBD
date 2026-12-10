import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Cpu,
  GraduationCap,
  Layers,
  Laptop,
  Megaphone,
  Moon,
  Palette,
  Phone,
  Scale,
  ShieldCheck,
  Star,
  Sun,
  Users,
} from 'lucide-react';
import type { AppRoute, PublicBootstrapData } from '../types/lms';
import { GENERATED_ASSETS } from '../types/lms';
import { SafeImage } from '../components/SafeImage';
import { BranchMap } from '../components/BranchMap';
import { EnquiryForm } from '../components/EnquiryForm';
import {
  BubbleCard,
  BubbleIcon,
  FloatingSphere,
  GlassNotification,
  GlassStatCard,
  LiquidButton,
} from '../components/glass';
import { GlassCourseCard } from '../components/glass/GlassCourseCard';

interface HomePageProps {
  data: PublicBootstrapData;
  onNavigate: (route: AppRoute) => void;
  compareIds: number[];
  onToggleCompare: (courseId: number) => void;
  onEnquireCourse: (courseTitle: string) => void;
  darkMode: boolean;
  onToggleTheme: () => void;
}

export function HomePage({
  data,
  onNavigate,
  compareIds,
  onToggleCompare,
  onEnquireCourse,
  darkMode,
  onToggleTheme,
}: HomePageProps) {
  const { settings, courses, branches, faculty, announcements, feedback } = data;
  const featuredCourses = courses.filter((c) => c.featured).slice(0, 6);

  const [fbName, setFbName] = useState('');
  const [fbCourse, setFbCourse] = useState(courses[0]?.title || '');
  const [fbRating, setFbRating] = useState(5);
  const [fbComment, setFbComment] = useState('');
  const [fbStatus, setFbStatus] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);
  const [fbSubmitting, setFbSubmitting] = useState(false);

  let certifications: string[] = [];
  try {
    certifications = JSON.parse(settings['certificationsJson'] || '[]');
  } catch {
    certifications = [
      'ISO 9001:2015 Certified (as represented in institute materials)',
      'Ministry of MSME, Government of India (as represented in institute materials)',
      'Registered under Public Trust & Society Act, Government of India (NCT Delhi)',
    ];
  }

  const categorySummaries = [
    {
      name: 'Computer & Accounting',
      subtitle: 'CCA, DCA, Tally Prime, Tally GST, ADITSM & ADCA',
      count: courses.filter((c) => c.category === 'Computer & Accounting').length,
      icon: BookOpen,
      tone: 'blue' as const,
    },
    {
      name: 'Career, Programming & Technology',
      subtitle: 'Full Stack, AI, Cyber Security, Web Dev, Video & 3D Animation',
      count: courses.filter((c) => c.category === 'Career, Programming & Technology').length,
      icon: Cpu,
      tone: 'cyan' as const,
    },
    {
      name: 'CAD & Engineering',
      subtitle: 'AutoCAD 2D/3D, SolidWorks & Unigraphics NX',
      count: courses.filter((c) => c.category === 'CAD & Engineering').length,
      icon: Layers,
      tone: 'indigo' as const,
    },
    {
      name: 'Creative Design',
      subtitle: 'Photoshop, Illustrator, Figma & PowerPoint',
      count: courses.filter((c) => c.category === 'Creative Design').length,
      icon: Palette,
      tone: 'gold' as const,
    },
  ];

  const handleFeedbackSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFbStatus(null);
    if (fbName.trim().length < 2 || fbComment.trim().length < 10) {
      setFbStatus({
        type: 'err',
        msg: 'Please enter your name and at least 10 characters of feedback.',
      });
      return;
    }
    setFbSubmitting(true);
    try {
      const res = await fetch('/api/public/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: fbName.trim(),
          courseName: fbCourse || 'General',
          rating: fbRating,
          comment: fbComment.trim(),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setFbStatus({ type: 'err', msg: json.error || 'Could not submit feedback.' });
        return;
      }
      setFbStatus({ type: 'ok', msg: json.message });
      setFbName('');
      setFbComment('');
    } catch {
      setFbStatus({ type: 'err', msg: 'Network error while submitting feedback.' });
    } finally {
      setFbSubmitting(false);
    }
  };

  return (
    <div className="space-y-0">
      {/* 1. LIQUID GLASS HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#030B20] via-[#071B49] to-[#04102E] text-white border-b border-[#B9E5FF]/15">
        {/* Soft atmospheric blue & gold glowing light sources */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-24 w-[460px] h-[460px] rounded-full bg-[#258BFF]/25 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 right-0 w-[420px] h-[420px] rounded-full bg-[#38BDF8]/18 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/3 w-[340px] h-[260px] rounded-full bg-[#D9AD45]/12 blur-[100px]"
        />

        {/* Floating 3D Translucent Glass Spheres (edge-positioned, non-blocking) */}
        <FloatingSphere
          size={190}
          variant="slow"
          tint="blue"
          className="absolute -top-14 right-10 opacity-70 hidden md:block"
        />
        <FloatingSphere
          size={112}
          variant="drift"
          tint="ice"
          className="absolute bottom-14 -left-10 opacity-65 hidden sm:block"
        />
        <FloatingSphere
          size={68}
          variant="slow"
          tint="gold"
          className="absolute top-36 right-[46%] opacity-55 hidden lg:block"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14 lg:pt-12 lg:pb-20">
          {/* Quiet glass utility bar above hero */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-7 text-xs text-[#B9E5FF]/85 border-b border-white/10">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-bold text-[#F4CE6A]">
                {settings['instituteName'] || 'Bright Future Computer Training Centre'}
              </span>
              <span aria-hidden="true">·</span>
              <span>ISO 9001:2015 Certified</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="hidden sm:inline">Ministry of MSME, Govt. of India</span>
              <span aria-hidden="true">·</span>
              <span>Faridabad</span>
            </div>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate({ name: 'verify' })}
                className="font-medium text-white/90 hover:text-[#B9E5FF] transition-colors cursor-pointer"
              >
                Verify Certificate
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ name: 'compare' })}
                className="font-medium text-white/90 hover:text-[#B9E5FF] transition-colors cursor-pointer"
              >
                Compare Courses{compareIds.length > 0 ? ` (${compareIds.length})` : ''}
              </button>
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
                className="inline-flex items-center gap-1.5 font-medium text-[#F4CE6A] hover:text-white transition-colors cursor-pointer"
              >
                {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                <span>{darkMode ? 'Light' : 'Dark'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch pt-10">
            {/* Left Dominant Brand & Typographic Column */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-between gap-8"
            >
              <div className="space-y-6">
                {/* Institute Logo inside a Luminous Glass Frame + Enlarged Bold Name */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
                  <div className="p-1.5 rounded-2xl bg-white/15 backdrop-blur-xl border border-[#B9E5FF]/45 shadow-[0_14px_34px_-12px_rgba(37,139,255,0.7),inset_0_1px_0_rgba(255,255,255,0.4)] shrink-0 self-start sm:self-center">
                    <div className="w-28 h-[84px] sm:w-32 sm:h-[96px] rounded-xl bg-white p-1.5 flex items-center justify-center overflow-hidden">
                      <SafeImage
                        src={settings['logoUrl'] || GENERATED_ASSETS.logo}
                        alt="Bright Future Computer Training Centre Logo"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-black tracking-tight text-white leading-[1.06] drop-shadow-[0_4px_20px_rgba(37,139,255,0.35)]">
                      {settings['instituteName'] || 'Bright Future Computer Training Centre'}
                    </h1>
                    <p className="text-xs sm:text-[13px] font-medium text-[#B9E5FF]/90">
                      Registered under Public Trust &amp; Society Act, Govt. of India (NCT Delhi)
                    </p>
                  </div>
                </div>

                {/* Hero Tagline */}
                <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold tracking-tight leading-[1.12] bg-gradient-to-r from-white via-[#EAF4FF] to-[#B9E5FF] bg-clip-text text-transparent">
                  {settings['heroHeadline'] || 'Learn Today. Lead Tomorrow.'}
                </h2>

                <p className="text-base sm:text-lg text-slate-200/90 leading-relaxed max-w-xl">
                  {settings['heroSubheadline'] ||
                    'Industry-aligned computer education, software engineering, accounting systems, CAD design, and applied digital labs across two modern campuses in Faridabad.'}
                </p>

                {/* Two Clear Liquid Glass CTA Buttons */}
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <LiquidButton
                    variant="primary"
                    size="lg"
                    onClick={() => onNavigate({ name: 'courses' })}
                  >
                    <span>Explore Courses</span>
                    <ArrowRight className="w-4 h-4" />
                  </LiquidButton>

                  <button
                    type="button"
                    onClick={() => onNavigate({ name: 'contact' })}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold rounded-2xl bg-white/10 hover:bg-white/18 backdrop-blur-xl text-white border border-[#B9E5FF]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] hover:-translate-y-0.5 transition-all whitespace-nowrap cursor-pointer"
                  >
                    <Phone className="w-4 h-4 text-[#F4CE6A]" />
                    <span>Admission Enquiry</span>
                  </button>
                </div>
              </div>

              {/* Verified Factual Metric Strip (Zero invented statistics) */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-4">
                <div className="rounded-2xl bg-white/8 backdrop-blur-xl border border-[#B9E5FF]/20 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#B9E5FF] tabular-nums">
                    {courses.length}
                  </p>
                  <p className="text-xs font-medium text-white/90 mt-0.5">Structured Courses</p>
                </div>
                <div className="rounded-2xl bg-white/8 backdrop-blur-xl border border-[#B9E5FF]/20 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#F4CE6A] tabular-nums">
                    {branches.length}
                  </p>
                  <p className="text-xs font-medium text-white/90 mt-0.5">Faridabad Campuses</p>
                </div>
                <div className="rounded-2xl bg-white/8 backdrop-blur-xl border border-[#B9E5FF]/20 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#B9E5FF] tabular-nums">
                    4
                  </p>
                  <p className="text-xs font-medium text-white/90 mt-0.5">Academic Tracks</p>
                </div>
              </div>
            </motion.div>

            {/* Right Dominant Glass Framed Campus Lab Visual */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex"
            >
              <div className="relative w-full rounded-3xl p-2 bg-white/10 backdrop-blur-xl border border-[#B9E5FF]/30 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.35)] flex">
                <div className="relative w-full rounded-2xl overflow-hidden min-h-[340px] lg:h-full">
                  <SafeImage
                    src={GENERATED_ASSETS.heroLab}
                    alt="Bright Future Computer Training Centre modern software engineering and CAD workstation laboratory"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030B20]/90 via-[#030B20]/25 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#04102E]/75 backdrop-blur-xl border border-[#B9E5FF]/30 p-4 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <p className="text-xs font-semibold text-[#F4CE6A]">
                          Hands-On Practical Training &amp; Verified Certification
                        </p>
                        <p className="text-sm font-medium text-white/95">
                          Dedicated Computer Labs, Project Work &amp; Online Certificate Verification
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate({ name: 'verify' })}
                        className="text-xs font-semibold text-[#B9E5FF] hover:text-white underline underline-offset-4 cursor-pointer whitespace-nowrap"
                      >
                        Verify Certificate
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. INSTITUTE INTRODUCTION & OFFICIAL RECOGNITION */}
      <section className="relative py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold text-[#0B63F6] dark:text-[#B9E5FF] tracking-wide">
                Institute Overview
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#071B49] dark:text-white tracking-tight">
                Practical Computer Education Built for Real Technical Careers
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-200/90 leading-relaxed">
                {settings['aboutIntro']}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {settings['philosophy']}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'about' })}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B63F6] dark:text-[#B9E5FF] hover:underline underline-offset-4 cursor-pointer"
                >
                  <span>Read About Our Teaching Methodology</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <BubbleCard className="lg:col-span-5 p-6 sm:p-7 space-y-5" accent="gold">
              <div className="flex items-center gap-3">
                <BubbleIcon tone="gold" size="sm">
                  <ShieldCheck className="w-4 h-4" />
                </BubbleIcon>
                <h3 className="font-display text-lg font-bold text-[#071B49] dark:text-white">
                  Certifications &amp; Registration
                </h3>
              </div>
              <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-200">
                {certifications.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#D9AD45] shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t border-[#071B49]/10 dark:border-[#B9E5FF]/15">
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'verify' })}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B63F6] dark:text-[#B9E5FF] hover:underline cursor-pointer"
                >
                  <Award className="w-4 h-4 text-[#D9AD45]" />
                  <span>Verify an Issued Certificate Online</span>
                </button>
              </div>
            </BubbleCard>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE BRIGHT FUTURE (Liquid Glass Bento) */}
      <section className="relative overflow-hidden py-16 lg:py-20 border-y border-[#071B49]/8 dark:border-[#B9E5FF]/12 bg-[#EAF2FF]/45 dark:bg-[#071B49]/25">
        <FloatingSphere
          size={150}
          variant="drift"
          tint="blue"
          className="absolute -bottom-16 right-8 opacity-45 hidden lg:block"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0B63F6] dark:text-[#B9E5FF]">Why Choose Bright Future</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#071B49] dark:text-white mt-1.5">
              Structured Curriculum, Dedicated Labs &amp; Practical Mastery
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
            <BubbleCard hover className="md:col-span-3 p-6 space-y-3.5">
              <BubbleIcon tone="blue" size="md">
                <Laptop className="w-5 h-5" />
              </BubbleIcon>
              <h3 className="font-display text-lg font-bold text-[#071B49] dark:text-white">
                01. One-Student-One-Workstation Practical Labs
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Every programming, accounting, CAD engineering, and design class pairs guided instruction with dedicated workstation practice so skills translate directly into workplace confidence.
              </p>
            </BubbleCard>

            <BubbleCard hover accent="gold" className="md:col-span-3 p-6 space-y-3.5">
              <BubbleIcon tone="gold" size="md">
                <GraduationCap className="w-5 h-5" />
              </BubbleIcon>
              <h3 className="font-display text-lg font-bold text-[#071B49] dark:text-white">
                02. Structured Academic Guidance &amp; Verified Certification
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Learners receive structured study guides, practical project evaluations, scheduled assessments, and institute certificates that employers can verify online.
              </p>
            </BubbleCard>

            <BubbleCard hover className="md:col-span-2 p-6 space-y-2.5">
              <h3 className="font-display text-base font-bold text-[#071B49] dark:text-white">
                03. Multi-Disciplinary Catalogue
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                From foundational Tally GST and ADCA to 12-month Full Stack Development, 18-month Cyber Security, and Unigraphics NX mold design.
              </p>
            </BubbleCard>

            <BubbleCard hover className="md:col-span-2 p-6 space-y-2.5">
              <h3 className="font-display text-base font-bold text-[#071B49] dark:text-white">
                04. Continuous Assessment
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Regular practical assignments, faculty review remarks, and scheduled lab examinations keep students accountable throughout their batch.
              </p>
            </BubbleCard>

            <BubbleCard hover className="md:col-span-2 p-6 space-y-2.5">
              <h3 className="font-display text-base font-bold text-[#071B49] dark:text-white">
                05. Two Accessible Campuses
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Conveniently located at Sanjay Colony Sector 23 (Main Sohna Road) and Jeewan Nagar Part-2 with flexible batch timings.
              </p>
            </BubbleCard>
          </div>
        </div>
      </section>

      {/* 4. COURSE CATEGORIES */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#0B63F6] dark:text-[#B9E5FF]">Academic Schools</p>
              <h2 className="font-display text-3xl font-bold text-[#071B49] dark:text-white mt-1">
                Four Specialized Course Categories
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'courses' })}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B63F6] dark:text-[#B9E5FF] hover:underline cursor-pointer whitespace-nowrap"
            >
              <span>Browse All {courses.length} Courses</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categorySummaries.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => onNavigate({ name: 'courses', category: cat.name })}
                  className="text-left bubble-card bubble-card-hover rounded-3xl p-6 flex flex-col justify-between gap-5 cursor-pointer group"
                >
                  <div className="space-y-3.5">
                    <BubbleIcon
                      tone={cat.tone}
                      size="md"
                      className="transition-transform duration-300 group-hover:scale-110"
                    >
                      <Icon className="w-5 h-5" />
                    </BubbleIcon>
                    <h3 className="font-display text-lg font-bold text-[#071B49] dark:text-white">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {cat.subtitle}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-[#071B49]/10 dark:border-[#B9E5FF]/15 text-xs font-semibold text-[#0B63F6] dark:text-[#B9E5FF]">
                    <span className="tabular-nums">{cat.count} Programmes</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FEATURED COURSES (Redesigned Bubble Glass Course Cards) */}
      <section className="relative overflow-hidden py-16 lg:py-20 bg-[#EAF2FF]/45 dark:bg-[#071B49]/25 border-y border-[#071B49]/8 dark:border-[#B9E5FF]/12">
        <FloatingSphere
          size={170}
          variant="slow"
          tint="ice"
          className="absolute -top-20 -left-14 opacity-40 hidden lg:block"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#0B63F6] dark:text-[#B9E5FF]">Featured Programmes</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#071B49] dark:text-white mt-1">
                Career-Focused Technical Tracks
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <LiquidButton
                variant="glass"
                size="sm"
                onClick={() => onNavigate({ name: 'compare' })}
              >
                <Scale className="w-3.5 h-3.5 text-[#D9AD45]" />
                <span>Compare ({compareIds.length})</span>
              </LiquidButton>
              <LiquidButton
                variant="primary"
                size="sm"
                onClick={() => onNavigate({ name: 'courses' })}
              >
                View All {courses.length} Courses
              </LiquidButton>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course) => (
              <GlassCourseCard
                key={course.id}
                course={course}
                isCompared={compareIds.includes(course.id)}
                onViewSyllabus={() => onNavigate({ name: 'course-detail', slug: course.slug })}
                onEnquire={() => onEnquireCourse(course.title)}
                onToggleCompare={() => onToggleCompare(course.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. LEARNING ENVIRONMENT & PRACTICAL TRAINING */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="bubble-card rounded-3xl p-2 overflow-hidden">
                <SafeImage
                  src={GENERATED_ASSETS.practicalLab}
                  alt="Faculty mentoring students during a practical programming session"
                  className="w-full h-full object-cover min-h-[240px] rounded-2xl"
                />
              </div>
              <div className="bubble-card rounded-3xl p-2 overflow-hidden">
                <SafeImage
                  src={GENERATED_ASSETS.cadStudio}
                  alt="CAD engineering workstation running 3D SolidWorks assembly models"
                  className="w-full h-full object-cover min-h-[240px] rounded-2xl"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-xs font-semibold text-[#0B63F6] dark:text-[#B9E5FF]">Learning Environment</p>
              <h2 className="font-display text-3xl font-bold text-[#071B49] dark:text-white">
                Hands-On Laboratories Designed for Engineering &amp; Applied Computing
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-200/90 leading-relaxed">
                {settings['practicalApproach']}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {settings['infrastructure']}
              </p>
              <ul className="space-y-2.5 text-sm text-[#071B49] dark:text-slate-100 pt-1">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#258BFF] dark:text-[#B9E5FF] shrink-0" />
                  <span>Individual workstations for coding, Tally Prime, CAD drafting, and 3D modeling</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#258BFF] dark:text-[#B9E5FF] shrink-0" />
                  <span>Weekly lab assignments reviewed directly by assigned batch instructors</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#258BFF] dark:text-[#B9E5FF] shrink-0" />
                  <span>Digital study materials, seminar workshops, and transparent exam schedules</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FACULTY & LATEST ANNOUNCEMENTS */}
      <section className="py-16 lg:py-20 bg-[#EAF2FF]/45 dark:bg-[#071B49]/25 border-y border-[#071B49]/8 dark:border-[#B9E5FF]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Faculty Introduction */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#0B63F6] dark:text-[#B9E5FF]">Faculty &amp; Mentors</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071B49] dark:text-white mt-1">
                Dedicated Domain Instructors
              </h2>
            </div>

            {faculty.length === 0 ? (
              <BubbleCard className="p-6 text-sm text-slate-600 dark:text-slate-300">
                Faculty profiles are updated directly by institute administration.
              </BubbleCard>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {faculty.map((member) => (
                  <BubbleCard key={member.id} hover className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <BubbleIcon tone="blue" size="md">
                        <span className="font-display font-bold text-xs">
                          {member.name
                            .split(' ')
                            .map((n) => n[0])
                            .slice(0, 2)
                            .join('')}
                        </span>
                      </BubbleIcon>
                      {member.isDemo && (
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                          Demo Profile
                        </span>
                      )}
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#071B49] dark:text-white">
                        {member.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#B58218] dark:text-[#F4CE6A] mt-0.5">
                        {member.designation}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-[#B9E5FF]/80 mt-0.5">
                        {member.department} · {member.qualification}
                      </p>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {member.bio}
                    </p>
                  </BubbleCard>
                ))}
              </div>
            )}
          </div>

          {/* Latest Announcements */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#0B63F6] dark:text-[#B9E5FF]">Notice Board</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071B49] dark:text-white mt-1">
                  Latest Announcements
                </h2>
              </div>
              <BubbleIcon tone="gold" size="sm">
                <Megaphone className="w-4 h-4" />
              </BubbleIcon>
            </div>

            {announcements.length === 0 ? (
              <BubbleCard className="p-6 text-sm text-slate-600 dark:text-slate-300">
                No public announcements posted right now. Check back soon or contact our admission desk for upcoming batch schedules.
              </BubbleCard>
            ) : (
              <div className="space-y-4">
                {announcements.slice(0, 4).map((item) => {
                  const dateLabel = new Date(item.publishedAt).toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  });
                  const metaParts = [dateLabel, item.authorName];
                  if (item.priority === 'important') metaParts.push('Important');
                  if (item.isDemo) metaParts.push('Demo Notice');
                  return (
                    <GlassNotification
                      key={item.id}
                      title={item.title}
                      body={item.content}
                      meta={metaParts.join(' · ')}
                      tone={item.priority === 'important' ? 'gold' : 'info'}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 8. STUDENT FEEDBACK & TESTIMONIALS */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <p className="text-xs font-semibold text-[#0B63F6] dark:text-[#B9E5FF]">Student Voices</p>
              <h2 className="font-display text-3xl font-bold text-[#071B49] dark:text-white mt-1">
                Verified Student Feedback
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                Published directly from verified student submissions reviewed by institute administration.
              </p>
            </div>

            {feedback.length === 0 ? (
              <BubbleCard className="p-6 text-sm text-slate-600 dark:text-slate-300">
                No published student feedback yet. Enrolled students can submit feedback using the form alongside.
              </BubbleCard>
            ) : (
              <div className="space-y-4">
                {feedback.map((item) => (
                  <blockquote key={item.id} className="bubble-card rounded-3xl p-6 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1 text-[#D9AD45]" aria-label={`${item.rating} out of 5 stars`}>
                        {Array.from({ length: item.rating }).map((_, idx) => (
                          <Star key={idx} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                      {item.isDemo && (
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          Demonstration Data
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      “{item.comment}”
                    </p>
                    <footer className="text-xs text-slate-500 dark:text-[#B9E5FF]/80 flex items-center gap-2">
                      <span className="font-semibold text-[#071B49] dark:text-white">
                        {item.studentName}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.courseName}</span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <form onSubmit={handleFeedbackSubmit} className="bubble-card rounded-3xl p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-3">
                <BubbleIcon tone="blue" size="sm">
                  <Users className="w-4 h-4" />
                </BubbleIcon>
                <h3 className="font-display text-lg font-bold text-[#071B49] dark:text-white">
                  Share Student Feedback
                </h3>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Current and past learners can share their training experience. Submissions are reviewed by the institute administrator before publishing.
              </p>

              {fbStatus && (
                <div
                  role="status"
                  className={`p-3.5 rounded-xl text-xs font-medium ${
                    fbStatus.type === 'ok'
                      ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-200 border border-emerald-400/40'
                      : 'bg-red-500/10 text-red-700 dark:text-red-200 border border-red-400/40'
                  }`}
                >
                  {fbStatus.msg}
                </div>
              )}

              <div>
                <label htmlFor="fb-name" className="block text-xs font-semibold text-[#071B49] dark:text-[#B9E5FF] mb-1.5">
                  Your Name
                </label>
                <input
                  id="fb-name"
                  type="text"
                  value={fbName}
                  onChange={(e) => setFbName(e.target.value)}
                  placeholder="Student full name"
                  className="glass-input w-full px-3.5 py-2.5 text-sm rounded-xl"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="fb-course" className="block text-xs font-semibold text-[#071B49] dark:text-[#B9E5FF] mb-1.5">
                    Course Attended
                  </label>
                  <select
                    id="fb-course"
                    value={fbCourse}
                    onChange={(e) => setFbCourse(e.target.value)}
                    className="glass-input w-full px-3.5 py-2.5 text-sm rounded-xl dark:[&>option]:bg-[#071B49] dark:[&>option]:text-white"
                  >
                    {courses.map((c) => (
                      <option key={c.id} value={c.title}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="fb-rating" className="block text-xs font-semibold text-[#071B49] dark:text-[#B9E5FF] mb-1.5">
                    Rating
                  </label>
                  <select
                    id="fb-rating"
                    value={fbRating}
                    onChange={(e) => setFbRating(Number(e.target.value))}
                    className="glass-input w-full px-3.5 py-2.5 text-sm rounded-xl dark:[&>option]:bg-[#071B49] dark:[&>option]:text-white"
                  >
                    <option value={5}>5 – Excellent</option>
                    <option value={4}>4 – Very Good</option>
                    <option value={3}>3 – Good</option>
                    <option value={2}>2 – Fair</option>
                    <option value={1}>1 – Needs Improvement</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="fb-comment" className="block text-xs font-semibold text-[#071B49] dark:text-[#B9E5FF] mb-1.5">
                  Your Review
                </label>
                <textarea
                  id="fb-comment"
                  rows={3}
                  value={fbComment}
                  onChange={(e) => setFbComment(e.target.value)}
                  placeholder="Share your experience with our faculty and computer labs..."
                  className="glass-input w-full px-3.5 py-2.5 text-sm rounded-xl"
                />
              </div>

              <LiquidButton type="submit" variant="primary" disabled={fbSubmitting} className="w-full">
                {fbSubmitting ? 'Submitting...' : 'Submit Feedback for Verification'}
              </LiquidButton>
            </form>
          </div>
        </div>
      </section>

      {/* 9. VERIFIED BRANCH LOCATIONS & GOOGLE MAP */}
      <section className="py-16 lg:py-20 bg-[#EAF2FF]/45 dark:bg-[#071B49]/25 border-y border-[#071B49]/8 dark:border-[#B9E5FF]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#0B63F6] dark:text-[#B9E5FF]">Our Campuses</p>
              <h2 className="font-display text-3xl font-extrabold text-[#071B49] dark:text-white mt-1">
                Visit Bright Future Computer Training Centre
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:w-auto">
              <GlassStatCard value={branches.length} label="Active Branches" accent="gold" />
              <GlassStatCard value="Mon–Sat" label="Lab Hours" accent="blue" />
            </div>
          </div>
          <BranchMap branches={branches} />
        </div>
      </section>

      {/* 10. ADMISSION ENQUIRY FORM */}
      <section className="py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm
            courses={courses}
            branches={branches}
            contactPhone={settings['contactPhone']}
            whatsappNumber={settings['whatsappNumber']}
          />
        </div>
      </section>
    </div>
  );
}
