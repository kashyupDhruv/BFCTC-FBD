import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { AppRoute } from '../types/lms';
import { GENERATED_ASSETS } from '../types/lms';
import { SafeImage } from './SafeImage';
import { LiquidButton } from './glass';

interface NavbarProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  logoUrl?: string;
  shortName?: string;
}

export function Navbar({ route, onNavigate, logoUrl, shortName }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: Array<{ label: string; target: AppRoute; activeNames: AppRoute['name'][] }> = [
    { label: 'Home', target: { name: 'home' }, activeNames: ['home'] },
    {
      label: 'Courses',
      target: { name: 'courses' },
      activeNames: ['courses', 'course-detail', 'compare'],
    },
    { label: 'About', target: { name: 'about' }, activeNames: ['about'] },
    { label: 'Campus', target: { name: 'campus' }, activeNames: ['campus', 'verify'] },
    { label: 'Contact', target: { name: 'contact' }, activeNames: ['contact'] },
  ];

  const handleNav = (target: AppRoute) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-40 glass-panel border-b border-[#071B49]/10 dark:border-[#B9E5FF]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[76px] sm:min-h-[82px] py-2 flex items-center justify-between gap-3 lg:gap-6">
        {/* Zone 1: Brand mark with new laptop-arrows logo and bold enlarged institution name */}
        <button
          type="button"
          onClick={() => handleNav({ name: 'home' })}
          className="flex items-center gap-2.5 sm:gap-3.5 text-left min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#258BFF] rounded-xl cursor-pointer group"
        >
          <span className="w-14 h-11 sm:w-16 sm:h-12 rounded-xl overflow-hidden bg-white shadow-[0_6px_18px_-4px_rgba(37,139,255,0.45)] ring-1 ring-[#B9E5FF]/60 dark:ring-[#B9E5FF]/45 shrink-0 flex items-center justify-center p-0.5 transition-transform duration-300 group-hover:scale-105">
            <SafeImage
              src={logoUrl || GENERATED_ASSETS.logo}
              alt="Bright Future Computer Training Centre Logo"
              className="w-full h-full object-contain"
            />
          </span>
          <span className="font-display text-sm sm:text-lg lg:text-xl xl:text-[1.35rem] font-black tracking-tight leading-[1.12] text-[#071B49] dark:text-white xl:whitespace-nowrap">
            {shortName || 'Bright Future Computer Training Centre'}
          </span>
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-5 lg:gap-6 shrink-0">
          {navItems.map((item) => {
            const active = item.activeNames.includes(route.name);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item.target)}
                aria-current={active ? 'page' : undefined}
                className={`relative text-sm font-medium whitespace-nowrap shrink-0 py-1.5 transition-colors cursor-pointer ${
                  active
                    ? 'text-[#0B63F6] dark:text-[#B9E5FF]'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#071B49] dark:hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full transition-all duration-300 ${
                    active
                      ? 'bg-gradient-to-r from-[#258BFF] via-[#B9E5FF] to-[#D9AD45] opacity-100 shadow-[0_0_10px_rgba(37,139,255,0.85)]'
                      : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <LiquidButton
            variant="primary"
            size="sm"
            onClick={() => handleNav({ name: 'contact' })}
            className="text-xs sm:text-sm px-4 py-2"
          >
            Admission Enquiry
          </LiquidButton>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-xl text-[#071B49] dark:text-[#B9E5FF] hover:bg-[#258BFF]/15 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#071B49]/10 dark:border-[#B9E5FF]/15 bg-[#F2F7FF]/95 dark:bg-[#051232]/95 backdrop-blur-2xl px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = item.activeNames.includes(route.name);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNav(item.target)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#258BFF]/15 text-[#0B63F6] dark:text-[#B9E5FF] border border-[#258BFF]/30'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-[#258BFF]/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav({ name: 'verify' })}
              className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-[#258BFF]/10 cursor-pointer"
            >
              Verify Certificate
            </button>
            <button
              type="button"
              onClick={() => handleNav({ name: 'compare' })}
              className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-[#258BFF]/10 cursor-pointer"
            >
              Compare Courses
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

export const GlassNavbar = Navbar;
