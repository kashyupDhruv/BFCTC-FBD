import { ArrowRight, BookOpen, Cpu, ShieldCheck, Users } from 'lucide-react';
import type { AppRoute, PublicBootstrapData } from '../types/lms';
import { GENERATED_ASSETS } from '../types/lms';
import { SafeImage } from '../components/SafeImage';
import { BubbleCard, BubbleIcon, FloatingSphere, LiquidButton } from '../components/glass';

interface AboutPageProps {
  data: PublicBootstrapData;
  onNavigate: (route: AppRoute) => void;
}

export function AboutPage({ data, onNavigate }: AboutPageProps) {
  const { settings, faculty } = data;
  let certifications: string[] = [];
  try {
    certifications = JSON.parse(settings['certificationsJson'] || '[]');
  } catch {
    certifications = [];
  }

  return (
    <div className="relative overflow-hidden">
      <FloatingSphere
        size={170}
        variant="slow"
        tint="blue"
        className="absolute -top-14 -right-12 opacity-40 hidden lg:block"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
        {/* Intro Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
            <div className="flex items-center gap-4">
              <div className="w-28 h-[84px] rounded-2xl bg-white p-1.5 shadow-[0_8px_24px_-6px_rgba(37,139,255,0.45)] ring-1 ring-[#B9E5FF]/60 shrink-0 flex items-center justify-center overflow-hidden">
                <SafeImage
                  src={settings['logoUrl'] || GENERATED_ASSETS.logo}
                  alt="Bright Future Computer Training Centre Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0B63F6] dark:text-[#B9E5FF]">
                  About the Institute
                </p>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-300 mt-0.5">
                  ISO 9001:2015 Certified · Faridabad
                </p>
              </div>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-black text-[#071B49] dark:text-white tracking-tight leading-[1.08]">
              {settings['instituteName'] || 'Bright Future Computer Training Centre'}
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-200/90 leading-relaxed">
              {settings['aboutIntro']}
            </p>
            <ul className="space-y-2.5 text-sm text-[#071B49] dark:text-slate-200 pt-2">
              {certifications.map((cert, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#D9AD45] shrink-0 mt-1" />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bubble-card rounded-3xl p-2 overflow-hidden min-h-[280px]">
            <SafeImage
              src={GENERATED_ASSETS.campusExterior}
              alt="Bright Future Computer Training Centre academic campus architecture"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <BubbleCard hover className="p-8 space-y-3">
            <p className="text-xs font-semibold text-[#0B63F6] dark:text-[#B9E5FF]">01. Vision</p>
            <h2 className="font-display text-2xl font-bold text-[#071B49] dark:text-white">
              Our Long-Term Educational Vision
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {settings['vision']}
            </p>
          </BubbleCard>

          <BubbleCard hover accent="gold" className="p-8 space-y-3">
            <p className="text-xs font-semibold text-[#B58218] dark:text-[#F4CE6A]">02. Mission</p>
            <h2 className="font-display text-2xl font-bold text-[#071B49] dark:text-white">
              Our Academic &amp; Vocational Mission
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {settings['mission']}
            </p>
          </BubbleCard>
        </section>

        {/* Philosophy, Teaching Methodology & Practical Approach */}
        <section className="space-y-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0B63F6] dark:text-[#B9E5FF]">Academic Standards</p>
            <h2 className="font-display text-3xl font-bold text-[#071B49] dark:text-white mt-1">
              Educational Philosophy &amp; Practical Methodology
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <BubbleCard hover className="p-6 space-y-3.5">
              <BubbleIcon tone="blue" size="md">
                <BookOpen className="w-5 h-5" />
              </BubbleIcon>
              <h3 className="font-display text-lg font-bold text-[#071B49] dark:text-white">
                Educational Philosophy
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {settings['philosophy']}
              </p>
            </BubbleCard>

            <BubbleCard hover accent="gold" className="p-6 space-y-3.5">
              <BubbleIcon tone="gold" size="md">
                <Users className="w-5 h-5" />
              </BubbleIcon>
              <h3 className="font-display text-lg font-bold text-[#071B49] dark:text-white">
                Teaching Methodology
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {settings['teachingMethodology']}
              </p>
            </BubbleCard>

            <BubbleCard hover accent="ice" className="p-6 space-y-3.5">
              <BubbleIcon tone="cyan" size="md">
                <Cpu className="w-5 h-5" />
              </BubbleIcon>
              <h3 className="font-display text-lg font-bold text-[#071B49] dark:text-white">
                Practical Learning Approach
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {settings['practicalApproach']}
              </p>
            </BubbleCard>
          </div>
        </section>

        {/* Infrastructure & Faculty Support */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 bubble-card rounded-3xl p-2 overflow-hidden">
            <SafeImage
              src={GENERATED_ASSETS.seminarHall}
              alt="Bright Future seminar auditorium and practical lab space"
              className="w-full h-full object-cover min-h-[280px] rounded-2xl"
            />
          </div>
          <BubbleCard className="lg:col-span-6 p-8 flex flex-col justify-center space-y-5">
            <div>
              <p className="text-xs font-semibold text-[#0B63F6] dark:text-[#B9E5FF]">Campus Infrastructure</p>
              <h2 className="font-display text-2xl font-bold text-[#071B49] dark:text-white mt-1">
                Workstations, Labs &amp; Student Support
              </h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {settings['infrastructure']}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {settings['facultySupport']}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <LiquidButton variant="primary" onClick={() => onNavigate({ name: 'courses' })}>
                <span>Explore Courses</span>
                <ArrowRight className="w-4 h-4" />
              </LiquidButton>
              <LiquidButton variant="glass" onClick={() => onNavigate({ name: 'contact' })}>
                Visit Our Campuses
              </LiquidButton>
            </div>
          </BubbleCard>
        </section>

        {/* Faculty Directory */}
        {faculty.length > 0 && (
          <section className="space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#0B63F6] dark:text-[#B9E5FF]">Teaching Team</p>
              <h2 className="font-display text-3xl font-bold text-[#071B49] dark:text-white mt-1">
                Faculty Profiles
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {faculty.map((member) => (
                <BubbleCard key={member.id} hover className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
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
                      <span className="text-xs text-slate-500 dark:text-slate-400">Demo Profile</span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#071B49] dark:text-white">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#B58218] dark:text-[#F4CE6A] mt-0.5">
                      {member.designation}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-[#B9E5FF]/80 mt-1">
                      {member.department} · {member.qualification}
                    </p>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {member.bio}
                  </p>
                </BubbleCard>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
