import { useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, Phone, Send } from 'lucide-react';
import type { Branch, Course } from '../types/lms';
import { validateEnquiryInput } from '../utils/lmsLogic';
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
  const [submitted, setSubmitted] = useState(false);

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

    setSubmitting(true);
    try {
      const res = await fetch('/api/public/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          courseInterest,
          branchId: branchId ? Number(branchId) : null,
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setServerError(data.error || 'Could not submit your enquiry.');
        return;
      }
      setSubmitted(true);
      setFullName('');
      setPhone('');
      setEmail('');
      setMessage('');
    } catch {
      setServerError('Network error. Please check your connection or call us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappHref = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
    `Hello Bright Future Computer Training Centre, I would like admission details${
      courseInterest ? ` for ${courseInterest}` : ''
    }.`,
  )}`;

  const wrapperClass = embedded
    ? 'space-y-5'
    : `bubble-card rounded-3xl ${compact ? 'p-6' : 'p-6 sm:p-8'} space-y-5`;

  if (submitted) {
    return (
      <div className={`${embedded ? 'py-4' : 'bubble-card rounded-3xl p-6 sm:p-8'} text-center space-y-4`}>
        <div className="flex justify-center">
          <BubbleIcon tone="cyan" size="lg">
            <CheckCircle2 className="w-7 h-7" />
          </BubbleIcon>
        </div>
        <h3 className="font-display text-xl font-bold text-[#071B49] dark:text-white">
          Admission Enquiry Recorded
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
          Thank you for reaching out to Bright Future Computer Training Centre. Our campus coordinator will contact you shortly with batch timings and counselling details.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <LiquidButton variant="primary" size="sm" onClick={() => setSubmitted(false)}>
            Submit Another Enquiry
          </LiquidButton>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-btn-glass inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl"
          >
            <MessageCircle className="w-4 h-4 text-[#D9AD45]" />
            Chat on WhatsApp
          </a>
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
            Request batch timings, fee structure, or campus counselling at Sanjay Colony or Jeewan Nagar.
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
            placeholder="name@example.com"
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
          <Send className="w-4 h-4" />
          <span>{submitting ? 'Submitting...' : 'Submit Admission Enquiry'}</span>
        </LiquidButton>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="liquid-btn-glass inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold"
        >
          <MessageCircle className="w-4 h-4 text-[#D9AD45]" />
          <span>WhatsApp Enquiry</span>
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
