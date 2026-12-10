import {
  ArrowRight,
  BookOpen,
  Box,
  Brain,
  Calculator,
  Code2,
  Compass,
  Cpu,
  Film,
  Globe,
  Layers,
  MessageSquare,
  Palette,
  Scale,
  Shield,
  Terminal,
} from 'lucide-react';
import type { Course } from '../../types/lms';
import { getCourseVisual } from '../../types/lms';
import { SafeImage } from '../SafeImage';
import { BubbleIcon } from './index';

interface GlassCourseCardProps {
  course: Course;
  isCompared: boolean;
  onViewSyllabus: () => void;
  onEnquire: () => void;
  onToggleCompare: () => void;
}

function getCourseIcon(course: Course) {
  const key = `${course.code} ${course.title}`.toLowerCase();
  if (key.includes('tally')) return Calculator;
  if (key.includes('cyber')) return Shield;
  if (key.includes('artificial intelligence') || key.includes('ai')) return Brain;
  if (key.includes('full stack')) return Layers;
  if (key.includes('web design')) return Palette;
  if (key.includes('web dev')) return Globe;
  if (key.includes('programming')) return Terminal;
  if (key.includes('video')) return Film;
  if (key.includes('3d animation')) return Box;
  if (key.includes('autocad') || key.includes('solidworks') || key.includes('unigraphics')) return Compass;
  if (key.includes('graphic')) return Palette;
  if (key.includes('aditsm')) return Cpu;
  if (key.includes('cca') || key.includes('dca') || key.includes('adca')) return BookOpen;
  return Code2;
}

function getCategoryTheme(category: string): {
  tone: 'blue' | 'gold' | 'cyan' | 'indigo';
  glowClass: string;
  accentText: string;
} {
  if (category === 'Computer & Accounting') {
    return {
      tone: 'gold',
      glowClass: 'from-[#D9AD45]/18 via-[#258BFF]/10 to-transparent',
      accentText: 'text-[#9F6F0D] dark:text-[#F4CE6A]',
    };
  }
  if (category === 'CAD & Engineering') {
    return {
      tone: 'cyan',
      glowClass: 'from-[#38BDF8]/20 via-[#258BFF]/10 to-transparent',
      accentText: 'text-[#0369A1] dark:text-[#7DD3FC]',
    };
  }
  if (category === 'Creative Design') {
    return {
      tone: 'indigo',
      glowClass: 'from-[#818CF8]/20 via-[#258BFF]/10 to-transparent',
      accentText: 'text-[#3730A3] dark:text-[#C7D2FE]',
    };
  }
  return {
    tone: 'blue',
    glowClass: 'from-[#258BFF]/22 via-[#B9E5FF]/10 to-transparent',
    accentText: 'text-[#0E4FC7] dark:text-[#B9E5FF]',
  };
}

export function GlassCourseCard({
  course,
  isCompared,
  onViewSyllabus,
  onEnquire,
  onToggleCompare,
}: GlassCourseCardProps) {
  const Icon = getCourseIcon(course);
  const theme = getCategoryTheme(course.category);
  const visual = getCourseVisual(course);

  return (
    <article className="group bubble-card bubble-card-hover rounded-3xl overflow-hidden flex flex-col justify-between">
      {/* Course Cover Visual Header */}
      <div className="relative h-44 sm:h-48 w-full overflow-hidden border-b border-[#071B49]/10 dark:border-[#B9E5FF]/15 bg-[#030B20]">
        <SafeImage
          src={visual.src}
          alt={`${course.title} practical training course`}
          className={`w-full h-full object-cover ${visual.position} transition-transform duration-500 group-hover:scale-105`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030B20]/80 via-[#030B20]/15 to-transparent"
        />

        {/* Top-Right Compare Toggle */}
        <button
          type="button"
          onClick={onToggleCompare}
          aria-label={isCompared ? `Remove ${course.title} from comparison` : `Add ${course.title} to comparison`}
          className={`absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border backdrop-blur-md ${
            isCompared
              ? 'bg-[#258BFF] text-white border-[#B9E5FF]/70 shadow-[0_6px_16px_-4px_rgba(37,139,255,0.65)]'
              : 'bg-[#030B20]/60 text-white border-white/25 hover:bg-[#071B49]/80 hover:border-[#B9E5FF]/60'
          }`}
        >
          <Scale className="w-3 h-3" />
          <span>{isCompared ? 'Added' : 'Compare'}</span>
        </button>

        {/* Bottom-Left Floating 3D Icon + Course Code/Duration Overlay */}
        <div className="absolute bottom-3 left-4 right-4 flex items-center gap-3">
          <BubbleIcon
            tone={theme.tone}
            size="sm"
            className="shrink-0 group-hover:-translate-y-0.5 transition-transform"
          >
            <Icon className="w-4 h-4" />
          </BubbleIcon>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="font-mono-tabular font-bold text-[#F4CE6A] drop-shadow-sm">
                {course.code}
              </span>
              {course.duration && (
                <>
                  <span aria-hidden="true" className="text-white/60">·</span>
                  <span className="font-semibold text-white drop-shadow-sm">
                    {course.duration}
                  </span>
                </>
              )}
            </div>
            <p className="text-[11px] text-[#EAF4FF]/85 truncate">
              {course.category}
            </p>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="relative p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
        {/* Subtle Category Accent Lighting */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-radial ${theme.glowClass} blur-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-300`}
        />

        <div className="relative space-y-4">
          {/* Title & Description */}
          <div className="space-y-2">
            <h3 className="font-display text-lg font-bold text-[#071B49] dark:text-white leading-snug">
              {course.title}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-200/85 leading-relaxed line-clamp-2">
              {course.description}
            </p>
          </div>

          {/* Numbered Syllabus Preview */}
          {course.syllabus.length > 0 && (
            <div className="pt-3 border-t border-[#071B49]/10 dark:border-[#B9E5FF]/15 space-y-1.5">
              <p className="text-[11px] font-semibold text-slate-500 dark:text-[#B9E5FF]/80">
                Syllabus Preview ({course.syllabus.length} Topics)
              </p>
              <ol className="space-y-1 text-xs text-[#071B49]/90 dark:text-slate-100/90">
                {course.syllabus.slice(0, 4).map((topic, idx) => (
                  <li key={`${topic}-${idx}`} className="flex items-baseline gap-2">
                    <span className={`font-mono-tabular text-[11px] font-semibold shrink-0 ${theme.accentText}`}>
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span className="truncate">{topic}</span>
                  </li>
                ))}
              </ol>
              {course.syllabus.length > 4 && (
                <p className="text-[11px] text-slate-500 dark:text-[#B9E5FF]/70 pl-6">
                  +{course.syllabus.length - 4} more syllabus topics
                </p>
              )}
            </div>
          )}
        </div>

        {/* Bottom Action Bar: View Full Syllabus + Enquiry */}
        <div className="relative pt-3 border-t border-[#071B49]/10 dark:border-[#B9E5FF]/15 flex items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={onViewSyllabus}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E4FC7] dark:text-[#B9E5FF] hover:text-[#258BFF] dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>View Full Syllabus</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>

          <button
            type="button"
            onClick={onEnquire}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold liquid-btn-glass cursor-pointer whitespace-nowrap"
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#258BFF] dark:text-[#B9E5FF]" />
            <span>Enquire</span>
          </button>
        </div>
      </div>
    </article>
  );
}

