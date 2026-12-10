import { ArrowLeft, BookOpen, CheckCircle2, Clock, Layers, Scale } from 'lucide-react';
import type { AppRoute, Branch, Course } from '../types/lms';
import { getCourseVisual } from '../types/lms';
import { SafeImage } from '../components/SafeImage';
import { EnquiryForm } from '../components/EnquiryForm';
import { BubbleCard, BubbleIcon, FloatingSphere, LiquidButton } from '../components/glass';

interface CourseDetailPageProps {
  slug: string;
  courses: Course[];
  branches: Branch[];
  settings: Record<string, string>;
  compareIds: number[];
  onToggleCompare: (id: number) => void;
  onNavigate: (route: AppRoute) => void;
}

export function CourseDetailPage({
  slug,
  courses,
  branches,
  settings,
  compareIds,
  onToggleCompare,
  onNavigate,
}: CourseDetailPageProps) {
  const course = courses.find((c) => c.slug === slug);

  if (!course) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <BubbleCard className="p-10 space-y-4">
          <h1 className="font-display text-2xl font-bold text-[#071B49] dark:text-white">
            Course Not Found
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            The requested course page could not be located in the current catalogue.
          </p>
          <LiquidButton variant="primary" onClick={() => onNavigate({ name: 'courses' })}>
            Back to Course Catalogue
          </LiquidButton>
        </BubbleCard>
      </div>
    );
  }

  const isCompared = compareIds.includes(course.id);

  return (
    <div className="relative overflow-hidden">
      <FloatingSphere
        size={170}
        variant="slow"
        tint="blue"
        className="absolute -top-16 -right-12 opacity-40 hidden lg:block"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'courses' })}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-[#B9E5FF] hover:text-[#0B63F6] dark:hover:text-white cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Courses</span>
          </button>

          <LiquidButton
            variant={isCompared ? 'gold' : 'glass'}
            size="sm"
            onClick={() => onToggleCompare(course.id)}
          >
            <Scale className="w-3.5 h-3.5" />
            <span>{isCompared ? 'Remove from Comparison' : 'Add to Course Comparison'}</span>
          </LiquidButton>
        </div>

        {/* Liquid Glass Course Hero Header */}
        <BubbleCard className="p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-[#B9E5FF]/85">
                <span className="font-mono-tabular font-bold text-[#0B63F6] dark:text-[#F4CE6A]">
                  {course.code}
                </span>
                <span aria-hidden="true">·</span>
                <span>{course.category}</span>
                {course.duration && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#071B49] dark:text-white inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#D9AD45]" />
                      {course.duration}
                    </span>
                  </>
                )}
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#071B49] dark:text-white tracking-tight leading-tight">
                {course.title}
              </h1>

              <p className="text-base text-slate-600 dark:text-slate-200/90 leading-relaxed">
                {course.description}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-[#071B49]/10 dark:border-[#B9E5FF]/15 text-xs">
                <div>
                  <p className="text-slate-500 dark:text-[#B9E5FF]/75">Programme Code</p>
                  <p className="font-mono-tabular font-bold text-[#071B49] dark:text-white mt-0.5">
                    {course.code}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500 dark:text-[#B9E5FF]/75">Duration</p>
                  <p className="font-semibold text-[#071B49] dark:text-[#F4CE6A] mt-0.5">
                    {course.duration ? course.duration : 'Confirmed during Admission'}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500 dark:text-[#B9E5FF]/75">Mode</p>
                  <p className="font-semibold text-[#071B49] dark:text-white mt-0.5">
                    Practical Lab + Classroom
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#B9E5FF]/35 shadow-xl min-h-[260px]">
              <SafeImage
                src={getCourseVisual(course).src}
                alt={course.title}
                className={`w-full h-full object-cover ${getCourseVisual(course).position}`}
              />
            </div>
          </div>
        </BubbleCard>

        {/* Syllabus & Enquiry */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-8">
            {/* Complete Syllabus */}
            <BubbleCard className="p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-3">
                <BubbleIcon tone="blue" size="sm">
                  <BookOpen className="w-4 h-4" />
                </BubbleIcon>
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#071B49] dark:text-white">
                    Complete Course Syllabus
                  </h2>
                  {course.syllabus.length > 0 && (
                    <p className="text-xs text-slate-500 dark:text-[#B9E5FF]/80 tabular-nums">
                      {course.syllabus.length} structured training modules
                    </p>
                  )}
                </div>
              </div>

              {course.syllabus.length > 0 ? (
                <ol className="divide-y divide-[#071B49]/8 dark:divide-[#B9E5FF]/12">
                  {course.syllabus.map((topic, index) => (
                    <li key={`${topic}-${index}`} className="py-3.5 flex items-center gap-4">
                      <span className="font-mono-tabular text-xs font-bold text-[#0B63F6] dark:text-[#F4CE6A] w-8 shrink-0">
                        {String(index + 1).padStart(2, '0')}.
                      </span>
                      <span className="text-sm sm:text-base font-medium text-[#071B49] dark:text-slate-100">
                        {topic}
                      </span>
                    </li>
                  ))}
                </ol>
              ) : (
                <div className="p-5 rounded-2xl bg-[#258BFF]/10 border border-[#258BFF]/25 space-y-2">
                  <p className="text-sm font-semibold text-[#071B49] dark:text-white">
                    Detailed Syllabus Provided at Campus Counselling
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    The detailed module breakdown for {course.title} is maintained directly by Bright Future Computer Training Centre and shared during admission counselling. Submit an enquiry alongside or call {settings['contactPhone'] || '+91 9992369151'} for the latest module sheet.
                  </p>
                </div>
              )}
            </BubbleCard>

            {/* Skills Students Will Learn */}
            {course.skills.length > 0 && (
              <BubbleCard className="p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <BubbleIcon tone="gold" size="sm">
                    <Layers className="w-4 h-4" />
                  </BubbleIcon>
                  <h2 className="font-display text-xl font-bold text-[#071B49] dark:text-white">
                    Key Practical Competencies
                  </h2>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {course.skills.map((skill, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#258BFF] dark:text-[#B9E5FF] shrink-0" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </BubbleCard>
            )}
          </div>

          {/* Pre-filled Admission Enquiry */}
          <div className="lg:col-span-5">
            <EnquiryForm
              courses={courses}
              branches={branches}
              defaultCourse={course.title}
              contactPhone={settings['contactPhone']}
              whatsappNumber={settings['whatsappNumber']}
              compact
            />
          </div>
        </div>
      </div>
    </div>
  );
}
