import { Moon, Phone, Sun, MessageCircle, MapPin, ShieldCheck } from 'lucide-react';
import type { AppRoute, Branch } from '../types/lms';
import { GENERATED_ASSETS } from '../types/lms';
import { SafeImage } from './SafeImage';

interface FooterProps {
  settings: Record<string, string>;
  branches: Branch[];
  onNavigate: (route: AppRoute) => void;
  darkMode: boolean;
  onToggleTheme: () => void;
}

export function Footer({ settings, branches, onNavigate, darkMode, onToggleTheme }: FooterProps) {
  const phone = settings['contactPhone'] || '+91 9992369151';
  const whatsapp = (settings['whatsappNumber'] || '919992369151').replace(/\D/g, '');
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

  let socials: Record<string, string> = {};
  try {
    socials = JSON.parse(settings['socialLinksJson'] || '{}');
  } catch {
    socials = {};
  }

  return (
    <footer className="relative overflow-hidden bg-[#030B20] text-[#EAF2FF] border-t border-[#B9E5FF]/15">
      {/* Subtle atmospheric electric-blue light bloom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-96 h-64 rounded-full bg-[#258BFF]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/5 w-80 h-56 rounded-full bg-[#D9AD45]/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Identity & Official Recognitions */}
          <div className="space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-20 h-16 rounded-2xl overflow-hidden bg-white p-1.5 shadow-[0_10px_28px_-8px_rgba(37,139,255,0.55)] ring-1 ring-[#B9E5FF]/60 shrink-0 flex items-center justify-center">
                <SafeImage
                  src={settings['logoUrl'] || GENERATED_ASSETS.logo}
                  alt="Bright Future Computer Training Centre Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="font-display text-lg sm:text-xl font-black tracking-tight leading-snug text-white">
                  {settings['instituteName'] || 'Bright Future Computer Training Centre'}
                </p>
                <p className="text-xs font-medium text-[#B9E5FF] mt-0.5">
                  Faridabad · Practical IT &amp; Computer Education
                </p>
              </div>
            </div>
            <ul className="space-y-2 text-xs text-slate-300 leading-relaxed pt-1">
              {certifications.map((cert, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D9AD45] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">Academic Links</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'courses' })}
                  className="hover:text-[#B9E5FF] transition-colors cursor-pointer"
                >
                  Complete Course Catalogue
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'compare' })}
                  className="hover:text-[#B9E5FF] transition-colors cursor-pointer"
                >
                  Compare Courses
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'verify' })}
                  className="hover:text-[#B9E5FF] transition-colors cursor-pointer"
                >
                  Verify Certificate
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'campus' })}
                  className="hover:text-[#B9E5FF] transition-colors cursor-pointer"
                >
                  Events, Seminars &amp; Gallery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'contact' })}
                  className="hover:text-[#B9E5FF] transition-colors cursor-pointer"
                >
                  Contact &amp; Admissions
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Verified Branch Locations */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">Campus Locations</h3>
            <div className="space-y-4 text-xs text-slate-300 leading-relaxed">
              {branches.map((branch) => (
                <div key={branch.id} className="space-y-1">
                  <p className="font-semibold text-white flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#258BFF] shrink-0" aria-hidden="true" />
                    <span>{branch.name}</span>
                  </p>
                  <p className="pl-5 text-slate-300">{branch.address}</p>
                  <p className="pl-5 text-slate-400">{branch.timings}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Column 4: Direct Admissions Contact & Theme */}
          <div className="space-y-4">
            <h3 className="font-display text-sm font-semibold text-white">Admissions &amp; Support</h3>
            <div className="space-y-3">
              <a
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 text-sm font-medium text-white hover:text-[#B9E5FF] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#258BFF]" aria-hidden="true" />
                <span className="font-mono-tabular">{phone}</span>
              </a>
              <a
                href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                  'Hello Bright Future Computer Training Centre, I would like admission information for your courses.',
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 backdrop-blur-md border border-[#B9E5FF]/30 text-xs font-semibold text-white transition-all whitespace-nowrap shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
              >
                <MessageCircle className="w-4 h-4 text-[#D9AD45]" aria-hidden="true" />
                WhatsApp Admission Desk
              </a>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3 text-xs text-slate-400">
              {Object.entries(socials).map(([platform, url]) =>
                url ? (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="capitalize hover:text-[#B9E5FF] transition-colors"
                  >
                    {platform}
                  </a>
                ) : null,
              )}
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-[#B9E5FF]/25 text-xs font-medium text-[#EAF4FF] transition-colors cursor-pointer"
              >
                {darkMode ? (
                  <Sun className="w-3.5 h-3.5 text-[#D9AD45]" />
                ) : (
                  <Moon className="w-3.5 h-3.5 text-[#B9E5FF]" />
                )}
                <span>{darkMode ? 'Switch to Ice-Blue Light Mode' : 'Switch to Midnight Glass Mode'}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {settings['instituteName'] || 'Bright Future Computer Training Centre'}. All rights reserved.
          </p>
          <p className="text-slate-400">
            Map views integrate Google Maps Platform and are subject to Google Maps End User Terms.
          </p>
        </div>
      </div>
    </footer>
  );
}
