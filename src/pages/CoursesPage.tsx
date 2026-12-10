import { useEffect, useState } from 'react';
import { BookOpen, Scale, Search, X } from 'lucide-react';
import type { AppRoute, Course } from '../types/lms';
import { COURSE_CATEGORIES } from '../types/lms';
import { filterCourses } from '../utils/lmsLogic';
import { BubbleCard, BubbleIcon, FloatingSphere, LiquidButton } from '../components/glass';
import { GlassCourseCard } from '../components/glass/GlassCourseCard';

interface CoursesPageProps {
  courses: Course[];
  initialCategory?: string;
  compareIds: number[];
  onToggleCompare: (id: number) => void;
  onEnquireCourse: (courseTitle: string) => void;
  onNavigate: (route: AppRoute) => void;
}

export function CoursesPage({
  courses,
  initialCategory,
  compareIds,
  onToggleCompare,
  onEnquireCourse,
  onNavigate,
}: CoursesPageProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>(initialCategory || 'All');

  useEffect(() => {
    if (initialCategory) {
      setCategory(initialCategory);
    }
  }, [initialCategory]);

  const filtered = filterCourses(courses, search, category);

  return (
    <div className="relative overflow-hidden">
      <FloatingSphere
        size={180}
        variant="slow"
        tint="blue"
        className="absolute -top-20 -right-12 opacity-40 hidden lg:block"
      />
      <FloatingSphere
        size={120}
        variant="drift"
        tint="ice"
        className="absolute top-96 -left-14 opacity-35 hidden lg:block"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-[#0B63F6] dark:text-[#B9E5FF]">
              Complete Course Directory
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#071B49] dark:text-white tracking-tight">
              Academic Programmes &amp; Technical Syllabus Catalogue
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Explore all {courses.length} structured programmes across Computer &amp; Accounting, Programming &amp; Technology, CAD Engineering, and Creative Design.
            </p>
          </div>

          <LiquidButton
            variant="primary"
            onClick={() => onNavigate({ name: 'compare' })}
            className="self-start lg:self-auto"
          >
            <Scale className="w-4 h-4" />
            <span>Compare Selected ({compareIds.length}/3)</span>
          </LiquidButton>
        </div>

        {/* Search & Category Filter Controls */}
        <BubbleCard className="p-4 sm:p-6 space-y-4">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#258BFF] dark:text-[#B9E5FF] absolute left-4 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <label htmlFor="course-search-input" className="sr-only">
              Search courses by name, code, or syllabus topic
            </label>
            <input
              id="course-search-input"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by course name, code, or syllabus topic (e.g. React.js, SolidWorks, GST, Photoshop)..."
              className="glass-input w-full pl-11 pr-10 py-3 text-sm rounded-xl placeholder:text-slate-400"
            />
            {search && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearch('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#071B49] dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Course categories"
            className="flex flex-wrap items-center gap-2"
          >
            {COURSE_CATEGORIES.map((cat) => {
              const active = category === cat;
              const countInCat =
                cat === 'All' ? courses.length : courses.filter((c) => c.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    active
                      ? 'liquid-btn-primary'
                      : 'liquid-btn-glass'
                  }`}
                >
                  {cat} ({countInCat})
                </button>
              );
            })}
          </div>
        </BubbleCard>

        {/* Results count */}
        <p className="text-xs text-slate-600 dark:text-[#B9E5FF]/80 tabular-nums">
          Showing {filtered.length} of {courses.length} courses
          {category !== 'All' ? ` in ${category}` : ''}
        </p>

        {/* Course Cards Grid */}
        {filtered.length === 0 ? (
          <BubbleCard className="p-12 text-center space-y-4">
            <div className="flex justify-center">
              <BubbleIcon tone="blue" size="lg">
                <BookOpen className="w-6 h-6" />
              </BubbleIcon>
            </div>
            <h2 className="font-display text-lg font-bold text-[#071B49] dark:text-white">
              No matching courses found
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Try clearing your search keyword or switching back to All categories.
            </p>
            <LiquidButton
              variant="primary"
              size="sm"
              onClick={() => {
                setSearch('');
                setCategory('All');
              }}
            >
              Reset Filters
            </LiquidButton>
          </BubbleCard>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((course) => (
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
        )}
      </div>
    </div>
  );
}
