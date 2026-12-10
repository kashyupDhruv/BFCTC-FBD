import { ArrowRight, Plus, Scale, Trash2 } from 'lucide-react';
import type { AppRoute, Course } from '../types/lms';
import { formatDurationLabel } from '../utils/lmsLogic';
import { BubbleCard, BubbleIcon, LiquidButton } from '../components/glass';

interface CompareCoursesPageProps {
  courses: Course[];
  compareIds: number[];
  onToggleCompare: (id: number) => void;
  onNavigate: (route: AppRoute) => void;
}

export function CompareCoursesPage({
  courses,
  compareIds,
  onToggleCompare,
  onNavigate,
}: CompareCoursesPageProps) {
  const selected = compareIds
    .map((id) => courses.find((c) => c.id === id))
    .filter((c): c is Course => Boolean(c));

  const availableToAdd = courses.filter((c) => !compareIds.includes(c.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#0B63F6] dark:text-[#B9E5FF]">Decision Matrix</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#071B49] dark:text-white mt-1">
            Compare Courses Side-by-Side
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Select up to 3 programmes to compare categories, supplied durations, syllabus modules, and core skills.
          </p>
        </div>

        {selected.length < 3 && availableToAdd.length > 0 && (
          <div className="flex items-center gap-2">
            <label htmlFor="add-compare-course" className="sr-only">
              Add a course to compare
            </label>
            <select
              id="add-compare-course"
              defaultValue=""
              onChange={(e) => {
                const val = Number(e.target.value);
                if (val > 0) {
                  onToggleCompare(val);
                  e.target.value = '';
                }
              }}
              className="glass-input px-4 py-2.5 text-sm rounded-xl dark:[&>option]:bg-[#071B49] dark:[&>option]:text-white"
            >
              <option value="">+ Add course to compare...</option>
              {availableToAdd.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {selected.length === 0 ? (
        <BubbleCard className="p-12 text-center space-y-4">
          <div className="flex justify-center">
            <BubbleIcon tone="blue" size="lg">
              <Scale className="w-7 h-7" />
            </BubbleIcon>
          </div>
          <h2 className="font-display text-xl font-bold text-[#071B49] dark:text-white">
            No Courses Selected for Comparison
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
            Choose courses from the dropdown above or pick from the full catalogue to compare syllabus topics side-by-side.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {courses.slice(0, 3).map((c) => (
              <LiquidButton
                key={c.id}
                variant="glass"
                size="sm"
                onClick={() => onToggleCompare(c.id)}
              >
                <Plus className="w-3.5 h-3.5 text-[#D9AD45]" />
                <span>{c.title}</span>
              </LiquidButton>
            ))}
          </div>
        </BubbleCard>
      ) : (
        <BubbleCard className="overflow-x-auto rounded-3xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#071B49]/10 dark:border-[#B9E5FF]/15">
                <th className="p-5 text-xs font-semibold text-slate-500 dark:text-[#B9E5FF]/80 w-44">
                  Comparison Attribute
                </th>
                {selected.map((course) => (
                  <th key={course.id} className="p-5 align-top min-w-[240px]">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-mono-tabular text-xs font-bold text-[#0B63F6] dark:text-[#F4CE6A]">
                          {course.code}
                        </p>
                        <p className="font-display text-base font-bold text-[#071B49] dark:text-white mt-0.5">
                          {course.title}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${course.title} from comparison`}
                        onClick={() => onToggleCompare(course.id)}
                        className="p-1.5 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-500/10 cursor-pointer transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#071B49]/8 dark:divide-[#B9E5FF]/12 text-sm">
              <tr>
                <td className="p-5 font-semibold text-[#071B49] dark:text-[#B9E5FF]">Category</td>
                {selected.map((c) => (
                  <td key={c.id} className="p-5 text-slate-700 dark:text-slate-200">
                    {c.category}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-5 font-semibold text-[#071B49] dark:text-[#B9E5FF]">Duration</td>
                {selected.map((c) => (
                  <td key={c.id} className="p-5 font-semibold text-[#071B49] dark:text-[#F4CE6A]">
                    {formatDurationLabel(c.duration)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-5 font-semibold text-[#071B49] dark:text-[#B9E5FF] align-top">
                  Syllabus Modules
                </td>
                {selected.map((c) => (
                  <td key={c.id} className="p-5 align-top">
                    {c.syllabus.length > 0 ? (
                      <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-200">
                        {c.syllabus.map((topic, idx) => (
                          <li key={idx}>
                            <span className="font-mono-tabular font-semibold text-[#0B63F6] dark:text-[#F4CE6A] mr-1.5">
                              {String(idx + 1).padStart(2, '0')}.
                            </span>
                            {topic}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        Shared during campus admission counselling
                      </span>
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-5 font-semibold text-[#071B49] dark:text-[#B9E5FF] align-top">
                  Key Skills
                </td>
                {selected.map((c) => (
                  <td key={c.id} className="p-5 align-top text-xs text-slate-600 dark:text-slate-300">
                    {c.skills.join(' · ') || 'Practical lab proficiency'}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-5 font-semibold text-[#071B49] dark:text-[#B9E5FF]">Action</td>
                {selected.map((c) => (
                  <td key={c.id} className="p-5">
                    <button
                      type="button"
                      onClick={() => onNavigate({ name: 'course-detail', slug: c.slug })}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B63F6] dark:text-[#B9E5FF] hover:underline cursor-pointer"
                    >
                      <span>Open Course &amp; Enquire</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </BubbleCard>
      )}
    </div>
  );
}
