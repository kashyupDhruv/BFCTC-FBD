import { useCallback, useEffect, useState } from 'react';
import type { AppRoute, PublicBootstrapData } from './types/lms';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { EnquiryForm } from './components/EnquiryForm';
import { GlassModal, LiquidButton } from './components/glass';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { CoursesPage } from './pages/CoursesPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { CompareCoursesPage } from './pages/CompareCoursesPage';
import { CampusPage } from './pages/CampusPage';
import { VerifyCertificatePage } from './pages/VerifyCertificatePage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [route, setRoute] = useState<AppRoute>({ name: 'home' });
  const [publicData, setPublicData] = useState<PublicBootstrapData | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [compareIds, setCompareIds] = useState<number[]>([]);
  const [quickEnquiryCourse, setQuickEnquiryCourse] = useState<string | null>(null);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return localStorage.getItem('bf_theme') !== 'light';
  });
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('bf_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('bf_theme', 'light');
    }
  }, [darkMode]);

  // Listen to Google Maps Platform Demo Key Quota Event (Case A)
  useEffect(() => {
    const handler = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handler);
    return () => window.removeEventListener('gmp-quota-exceeded', handler);
  }, []);

  const fetchPublicBootstrap = useCallback(async () => {
    try {
      setLoadError(null);
      const res = await fetch('/api/public/bootstrap');
      const json = await res.json();
      if (!res.ok) {
        setLoadError(json.error || 'Could not load institute website.');
        return;
      }
      setPublicData(json);
    } catch {
      setLoadError('Unable to reach server. Please refresh in a moment.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchPublicBootstrap();
  }, [fetchPublicBootstrap]);

  const navigate = useCallback((next: AppRoute) => {
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleCompare = useCallback((courseId: number) => {
    setCompareIds((prev) => {
      if (prev.includes(courseId)) return prev.filter((id) => id !== courseId);
      if (prev.length >= 3) return [...prev.slice(1), courseId];
      return [...prev, courseId];
    });
  }, []);

  const handleQuickEnquire = useCallback((courseTitle: string) => {
    setQuickEnquiryCourse(courseTitle);
  }, []);

  return (
    <div className="min-h-screen flex flex-col liquid-canvas text-[#071B49] dark:text-[#F4F9FF] transition-colors overflow-x-clip">
      {/* Required Google Maps Platform Demo Key Quota Banner */}
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar
        route={route}
        onNavigate={navigate}
        logoUrl={publicData?.settings['logoUrl']}
        shortName={publicData?.settings['instituteName'] || 'Bright Future Computer Training Centre'}
      />

      <main className="flex-1">
        {loading && !publicData ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
            <div className="h-12 w-2/3 rounded-2xl bubble-card animate-pulse" />
            <div className="h-64 w-full rounded-3xl bubble-card animate-pulse" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="h-44 rounded-2xl bubble-card animate-pulse" />
              <div className="h-44 rounded-2xl bubble-card animate-pulse" />
              <div className="h-44 rounded-2xl bubble-card animate-pulse" />
            </div>
          </div>
        ) : loadError && !publicData ? (
          <div className="max-w-xl mx-auto px-4 py-20 text-center">
            <div className="bubble-card rounded-3xl p-8 space-y-4">
              <h1 className="font-display text-2xl font-bold text-[#071B49] dark:text-white">
                Connection Interrupted
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300">{loadError}</p>
              <LiquidButton variant="primary" onClick={() => void fetchPublicBootstrap()}>
                Retry Loading
              </LiquidButton>
            </div>
          </div>
        ) : publicData ? (
          <>
            {route.name === 'home' && (
              <HomePage
                data={publicData}
                onNavigate={navigate}
                compareIds={compareIds}
                onToggleCompare={handleToggleCompare}
                onEnquireCourse={handleQuickEnquire}
                darkMode={darkMode}
                onToggleTheme={() => setDarkMode((d) => !d)}
              />
            )}

            {route.name === 'about' && <AboutPage data={publicData} onNavigate={navigate} />}

            {route.name === 'courses' && (
              <CoursesPage
                courses={publicData.courses}
                initialCategory={route.category}
                compareIds={compareIds}
                onToggleCompare={handleToggleCompare}
                onEnquireCourse={handleQuickEnquire}
                onNavigate={navigate}
              />
            )}

            {route.name === 'course-detail' && (
              <CourseDetailPage
                slug={route.slug}
                courses={publicData.courses}
                branches={publicData.branches}
                settings={publicData.settings}
                compareIds={compareIds}
                onToggleCompare={handleToggleCompare}
                onNavigate={navigate}
              />
            )}

            {route.name === 'compare' && (
              <CompareCoursesPage
                courses={publicData.courses}
                compareIds={compareIds}
                onToggleCompare={handleToggleCompare}
                onNavigate={navigate}
              />
            )}

            {route.name === 'campus' && <CampusPage data={publicData} />}

            {route.name === 'verify' && <VerifyCertificatePage />}

            {route.name === 'contact' && <ContactPage data={publicData} />}
          </>
        ) : null}
      </main>

      {publicData && (
        <Footer
          settings={publicData.settings}
          branches={publicData.branches}
          onNavigate={navigate}
          darkMode={darkMode}
          onToggleTheme={() => setDarkMode((d) => !d)}
        />
      )}

      {/* Global Liquid Glass Quick Enquiry Modal for all 18 course cards */}
      {publicData && (
        <GlassModal
          open={quickEnquiryCourse !== null}
          onClose={() => setQuickEnquiryCourse(null)}
          title={quickEnquiryCourse ? `Enquire: ${quickEnquiryCourse}` : 'Admission Enquiry'}
          subtitle="Bright Future Computer Training Centre · Faridabad"
        >
          <EnquiryForm
            key={quickEnquiryCourse || 'modal-enquiry'}
            courses={publicData.courses}
            branches={publicData.branches}
            defaultCourse={quickEnquiryCourse || ''}
            contactPhone={publicData.settings['contactPhone']}
            whatsappNumber={publicData.settings['whatsappNumber']}
            embedded
          />
        </GlassModal>
      )}
    </div>
  );
}
