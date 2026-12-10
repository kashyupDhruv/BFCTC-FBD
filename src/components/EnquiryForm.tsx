import { useState, type FormEvent } from 'react';
import { CheckCircle2, ExternalLink, MessageCircle, Phone } from 'lucide-react';
import type { Branch, Course } from '../types/lms';
import {
  buildWhatsAppEnquiryMessage,
  buildWhatsAppEnquiryUrl,
  validateEnquiryInput,
} from '../utils/lmsLogic';
import { BubbleIcon, LiquidButton } from './glass';

interface EnquiryFormProps {
  courses: Course[];
  branches: Branch[];
  defaultCourse?: string;
  contactPhone?: string;
  whatsappNumber?: string;
  compact?: boolean;
  embedded?: boolean;
}

interface SubmittedWhatsAppState {
  url: string;
  previewText: string;
  studentName: string;
  course: string;
}

function triggerWhatsAppNavigation(url: string) {
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function EnquiryForm({
  courses,
  branches,
  defaultCourse = '',
  contactPhone = '+91 9992369151',
  whatsappNumber = '919992369151',
  compact = false,
  embedded = false,
}: EnquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [courseInterest, setCourseInterest] = useState(defaultCourse);
  const [branchId, setBranchId] = useState<string>(branches[0] ? String(branches[0].id) : '');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedWhatsApp, setSubmittedWhatsApp] = useState<SubmittedWhatsAppState | null>(null);

  const selectedBranchName = branches.find((b) => String(b.id) === branchId)?.name || '';

  const liveWhatsAppHref = buildWhatsAppEnquiryUrl(whatsappNumber, {
    fullName,
    phone,
    email,
    courseInterest,
    branchName: selectedBranchName,
    message,
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const validationErrors = validateEnquiryInput({
      fullName,
      phone,
      email,
      courseInterest,
      message,
    });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const payload = {
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      courseInterest,
      branchName: selectedBranchName,
      message: message.trim(),
    };

    const whatsappUrl = buildWhatsAppEnquiryUrl(whatsappNumber, payload);
    const previewText = buildWhatsAppEnquiryMessage(payload);

    setSubmitting(true);
    try {
      const res = await fetch('/api/public/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: payload.fullName,
          phone: payload.phone,
          email: payload.email,
          courseInterest: payload.courseInterest,
          branchId: branchId ? Number(branchId) : null,
          message: payload.message,
        }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await res.json();
        if (!res.ok) {
          setServerError(data.error || 'Could not submit your enquiry.');
          return;
        }
      }
    } catch {
      // Static deployment (e.g. Vercel): continue directly to WhatsApp delivery
    } finally {
      setSubmitting(false);
    }

    setSubmittedWhatsApp({
      url: whatsappUrl,
      previewText,
      studentName: payload.fullName,
      course: payload.courseInterest,
    });
    triggerWhatsAppNavigation(whatsappUrl);

    setFullName('');
    setPhone('');
    setEmail('');
    setMessage('');
  };

  const wrapperClass = embedded
    ? 'space-y-5'
    : `bubble-card rounded-3xl ${compact ? 'p-6' : 'p-6 sm:p-8'} space-y-5`;

  if (submittedWhatsApp) {
    return (
      <div className={`${embedded ? 'py-2' : 'bubble-card rounded-3xl p-6 sm:p-8'} text-center space-y-4`}>
        <div className="flex justify-center">
          <BubbleIcon tone="cyan" size="lg">
            <CheckCircle2 className="w-7 h-7" />
          </BubbleIcon>
        </div>
        <div className="space-y-1.5">
          <h3 className="font-display text-xl font-bold text-[#071B49] dark:text-white">
            Enquiry Saved &amp; Ready on WhatsApp
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
            Your admission enquiry has been recorded and prepared for WhatsApp (<span className="font-mono-tabular font-semibold text-[#071B49] dark:text-[#F4CE6A]">{contactPhone}</span>). Click below if WhatsApp did not open automatically.
          </p>
        </div>

        <div className="text-left max-w-md mx-auto rounded-2xl bg-[#EAF2FF]/70 dark:bg-white/6 border border-[#071B49]/10 dark:border-[#B9E5FF]/20 p-4 text-xs text-[#071B49] dark:text-slate-200 whitespace-pre-line font-mono-tabular leading-relaxed">
          {submittedWhatsApp.previewText}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={submittedWhatsApp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-btn-primary inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-2xl whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Open &amp; Send on WhatsApp</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <LiquidButton variant="glass" size="sm" onClick={() => setSubmittedWhatsApp(null)}>
            Submit Another Enquiry
          </LiquidButton>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={wrapperClass}>
      {!embedded && (
        <div>
          <h3 className="font-display text-xl font-bold text-[#071B49] dark:text-white">
            Admission &amp; Course Enquiry
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Submit your details to send your admission enquiry directly to our WhatsApp desk (<span className="font-mono-tabular font-semibold">{contactPhone}</span>).
          </p>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="p-3.5 rounded-xl bg-red-500/10 border border-red-400/40 text-xs font-medium text-red-700 dark:text-red-200"
        >
          {serverError}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enquiry-name" className="block text-xs font-semibold text-[#071B49] dark:text-[#B9E5FF] mb-1.5">
            Full Name *
          </label>
          <input
            id="enquiry-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter student full name"
            className="glass-input w-full px-4 py-2.5 text-sm rounded-xl placeholder:text-slate-400"
          />
          {errors.fullName && <p className="text-xs text-red-600 dark:text-red-300 mt-1">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="enquiry-phone" className="block text-xs font-semibold text-[#071B49] dark:text-[#B9E5FF] mb-1.5">
            Mobile Number *
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 9XXXXXXXXX"
            className="glass-input w-full px-4 py-2.5 text-sm rounded-xl placeholder:text-slate-400"
          />
          {errors.phone && <p className="text-xs text-red-600 dark:text-red-300 mt-1">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="enquiry-email" className="block text-xs font-semibold text-[#071B49] dark:text-[#B9E5FF] mb-1.5">
            Email Address (Optional)
          </label>
          <input
            id="enquiry-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="rktiitm@gmail.com"
            className="glass-input w-full px-4 py-2.5 text-sm rounded-xl placeholder:text-slate-400"
          />
          {errors.email && <p className="text-xs text-red-600 dark:text-red-300 mt-1">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="enquiry-branch" className="block text-xs font-semibold text-[#071B49] dark:text-[#B9E5FF] mb-1.5">
            Preferred Campus
          </label>
          <select
            id="enquiry-branch"
            value={branchId}
            onChange={(e) => setBranchId(e.target.value)}
            className="glass-input w-full px-4 py-2.5 text-sm rounded-xl dark:[&>option]:bg-[#071B49] dark:[&>option]:text-white"
          >
            {branches.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-course" className="block text-xs font-semibold text-[#071B49] dark:text-[#B9E5FF] mb-1.5">
          Course of Interest *
        </label>
        <select
          id="enquiry-course"
          value={courseInterest}
          onChange={(e) => setCourseInterest(e.target.value)}
          className="glass-input w-full px-4 py-2.5 text-sm rounded-xl dark:[&>option]:bg-[#071B49] dark:[&>option]:text-white"
        >
          <option value="">Select a course...</option>
          {courses.map((c) => (
            <option key={c.id} value={c.title}>
              {c.title}
              {c.duration ? ` (${c.duration})` : ''}
            </option>
          ))}
        </select>
        {errors.courseInterest && <p className="text-xs text-red-600 dark:text-red-300 mt-1">{errors.courseInterest}</p>}
      </div>

      <div>
        <label htmlFor="enquiry-message" className="block text-xs font-semibold text-[#071B49] dark:text-[#B9E5FF] mb-1.5">
          Questions or Preferred Batch Time
        </label>
        <textarea
          id="enquiry-message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your background or preferred morning/afternoon/evening schedule..."
          className="glass-input w-full px-4 py-2.5 text-sm rounded-xl placeholder:text-slate-400"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <LiquidButton type="submit" variant="primary" disabled={submitting}>
          <MessageCircle className="w-4 h-4" />
          <span>{submitting ? 'Preparing WhatsApp...' : 'Send Enquiry on WhatsApp'}</span>
        </LiquidButton>

        <a
          href={liveWhatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          className="liquid-btn-glass inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold"
        >
          <MessageCircle className="w-4 h-4 text-[#D9AD45]" />
          <span>Direct WhatsApp Chat</span>
        </a>

        <a
          href={`tel:${contactPhone.replace(/\s+/g, '')}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-[#B9E5FF]/90 hover:text-[#258BFF] dark:hover:text-white font-mono-tabular transition-colors"
        >
          <Phone className="w-3.5 h-3.5 text-[#D9AD45]" />
          <span>{contactPhone}</span>
        </a>
      </div>
    </form>
  );
}

