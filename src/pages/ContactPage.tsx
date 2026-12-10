import { Mail, MessageCircle, Phone } from 'lucide-react';
import type { PublicBootstrapData } from '../types/lms';
import { BranchMap } from '../components/BranchMap';
import { EnquiryForm } from '../components/EnquiryForm';
import { BubbleIcon, FloatingSphere } from '../components/glass';

interface ContactPageProps {
  data: PublicBootstrapData;
}

export function ContactPage({ data }: ContactPageProps) {
  const { settings, branches, courses } = data;
  const phone = settings['contactPhone'] || '+91 9992369151';
  const whatsapp = (settings['whatsappNumber'] || '919992369151').replace(/\D/g, '');
  const email = settings['contactEmail'] || 'admissions@brightfuturecentre.in';

  return (
    <div className="relative overflow-hidden">
      <FloatingSphere
        size={160}
        variant="slow"
        tint="blue"
        className="absolute -top-12 -right-12 opacity-40 hidden lg:block"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-14">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold text-[#0B63F6] dark:text-[#B9E5FF]">
            Contact &amp; Admissions
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#071B49] dark:text-white">
            Connect With Our Faridabad Campuses
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Speak directly with our admission desk, message us on WhatsApp, or visit either branch for hands-on lab counselling.
          </p>
        </div>

        {/* Direct Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <a
            href={`tel:${phone.replace(/\s+/g, '')}`}
            className="bubble-card bubble-card-hover rounded-3xl p-6 space-y-3 block"
          >
            <BubbleIcon tone="blue" size="md">
              <Phone className="w-5 h-5" />
            </BubbleIcon>
            <h2 className="font-display text-base font-bold text-[#071B49] dark:text-white">
              Click to Call
            </h2>
            <p className="font-mono-tabular text-lg font-bold text-[#0B63F6] dark:text-[#F4CE6A]">
              {phone}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Monday to Saturday · Direct campus desk
            </p>
          </a>

          <a
            href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
              'Hello Bright Future Computer Training Centre, I would like information about admissions and batch timings.',
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bubble-card bubble-card-hover rounded-3xl p-6 space-y-3 block"
          >
            <BubbleIcon tone="gold" size="md">
              <MessageCircle className="w-5 h-5" />
            </BubbleIcon>
            <h2 className="font-display text-base font-bold text-[#071B49] dark:text-white">
              WhatsApp Enquiry
            </h2>
            <p className="text-sm font-semibold text-[#0B63F6] dark:text-[#F4CE6A]">
              Instant Admission Desk Chat
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Ask about course syllabi, schedules &amp; upcoming batches
            </p>
          </a>

          <a
            href={`mailto:${email}`}
            className="bubble-card bubble-card-hover rounded-3xl p-6 space-y-3 block"
          >
            <BubbleIcon tone="cyan" size="md">
              <Mail className="w-5 h-5" />
            </BubbleIcon>
            <h2 className="font-display text-base font-bold text-[#071B49] dark:text-white">
              Email Admissions
            </h2>
            <p className="text-sm font-semibold text-[#0B63F6] dark:text-[#B9E5FF] break-all">
              {email}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Course details, institutional inquiries &amp; verification
            </p>
          </a>
        </div>

        {/* Verified Interactive Branch Map */}
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-[#071B49] dark:text-white">
            Verified Campus Locations
          </h2>
          <BranchMap branches={branches} />
        </section>

        {/* Admission Form */}
        <section className="max-w-4xl">
          <EnquiryForm
            courses={courses}
            branches={branches}
            contactPhone={phone}
            whatsappNumber={whatsapp}
          />
        </section>
      </div>
    </div>
  );
}
