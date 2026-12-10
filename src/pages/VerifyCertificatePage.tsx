import { useState, type FormEvent } from 'react';
import { AlertTriangle, Award, CheckCircle2, Search, ShieldCheck } from 'lucide-react';
import { BubbleCard, BubbleIcon, FloatingSphere, LiquidButton } from '../components/glass';
import { STATIC_CERTIFICATES } from '../data/staticBootstrap';

interface VerifiedCertificate {
  id: number;
  certificateNo: string;
  studentName: string;
  courseTitle: string;
  issueDate: string;
  grade: string;
  status: string;
  isDemo: boolean;
}

export function VerifyCertificatePage() {
  const [certNo, setCertNo] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<VerifiedCertificate | null>(null);
  const [error, setError] = useState<string | null>(null);

  const runVerification = async (query: string) => {
    const trimmed = query.trim();
    if (trimmed.length < 4) {
      setError('Please enter a valid Certificate Number (at least 4 characters).');
      setResult(null);
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch(
        `/api/public/certificates/verify?certificateNo=${encodeURIComponent(trimmed)}`,
      );
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await res.json();
        if (!res.ok || !data.certificate) {
          setError(data.error || 'No certificate record found for that certificate number.');
          return;
        }
        setResult(data.certificate);
        return;
      }
    } catch {
      // Fall back to static demonstration registry when hosted statically on Vercel
    } finally {
      setLoading(false);
    }

    const staticMatch = STATIC_CERTIFICATES.find(
      (item) => item.certificateNo.toUpperCase() === trimmed.toUpperCase(),
    );
    if (staticMatch) {
      setResult(staticMatch);
    } else {
      setError('No certificate record found for that certificate number.');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void runVerification(certNo);
  };

  return (
    <div className="relative overflow-hidden">
      <FloatingSphere
        size={150}
        variant="slow"
        tint="gold"
        className="absolute -top-12 right-12 opacity-35 hidden md:block"
      />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-8">
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <BubbleIcon tone="gold" size="lg">
              <Award className="w-7 h-7" />
            </BubbleIcon>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#071B49] dark:text-white">
            Official Certificate Verification
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
            Confirm the authenticity of certificates issued by Bright Future Computer Training Centre directly against our institute database.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bubble-card rounded-3xl p-6 sm:p-8 space-y-4">
          <label htmlFor="cert-no-input" className="block text-xs font-semibold text-[#071B49] dark:text-[#B9E5FF]">
            Certificate Number
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              id="cert-no-input"
              type="text"
              value={certNo}
              onChange={(e) => setCertNo(e.target.value)}
              placeholder="e.g. BF-2026-DEMO-001"
              className="glass-input flex-1 px-4 py-3 text-sm font-mono-tabular rounded-xl placeholder:text-slate-400"
            />
            <LiquidButton type="submit" variant="primary" disabled={loading}>
              <Search className="w-4 h-4" />
              <span>{loading ? 'Verifying...' : 'Verify Certificate'}</span>
            </LiquidButton>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 pt-1">
            <span>Demo test number available:</span>
            <button
              type="button"
              onClick={() => {
                setCertNo('BF-2026-DEMO-001');
                void runVerification('BF-2026-DEMO-001');
              }}
              className="font-mono-tabular font-semibold text-[#0B63F6] dark:text-[#F4CE6A] underline underline-offset-4 cursor-pointer"
            >
              Try BF-2026-DEMO-001 (Demonstration Record)
            </button>
          </div>
        </form>

        {error && (
          <div
            role="alert"
            className="bubble-card rounded-3xl p-6 border-red-400/50 flex items-start gap-3"
          >
            <AlertTriangle className="w-5 h-5 text-red-500 dark:text-red-300 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display text-base font-bold text-[#071B49] dark:text-white">
                Verification Unsuccessful
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{error}</p>
            </div>
          </div>
        )}

        {result && (
          <BubbleCard accent="gold" className="p-6 sm:p-8 border-[#D9AD45]/60 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#071B49]/10 dark:border-[#B9E5FF]/15">
              <div className="flex items-center gap-3">
                <BubbleIcon tone={result.status === 'issued' ? 'cyan' : 'gold'} size="sm">
                  {result.status === 'issued' ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5" />
                  )}
                </BubbleIcon>
                <div>
                  <h2 className="font-display text-lg font-bold text-[#071B49] dark:text-white">
                    {result.status === 'issued' ? 'Certificate Verified' : 'Certificate Revoked'}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-[#B9E5FF]/80 font-mono-tabular">
                    Registry ID: {result.certificateNo}
                  </p>
                </div>
              </div>
              {result.isDemo && (
                <span className="text-xs font-semibold text-[#B58218] dark:text-[#F4CE6A]">
                  Demonstration Record
                </span>
              )}
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-xs text-slate-500 dark:text-[#B9E5FF]/75">Student Name</dt>
                <dd className="font-semibold text-[#071B49] dark:text-white mt-0.5">
                  {result.studentName}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-[#B9E5FF]/75">Programme Completed</dt>
                <dd className="font-semibold text-[#071B49] dark:text-white mt-0.5">
                  {result.courseTitle}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-[#B9E5FF]/75">Issue Date</dt>
                <dd className="font-mono-tabular font-semibold text-[#071B49] dark:text-white mt-0.5">
                  {result.issueDate}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-[#B9E5FF]/75">Grade Achieved</dt>
                <dd className="font-mono-tabular font-semibold text-[#0B63F6] dark:text-[#F4CE6A] mt-0.5">
                  {result.grade}
                </dd>
              </div>
            </dl>

            <div className="pt-3 border-t border-[#071B49]/10 dark:border-[#B9E5FF]/15 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-300">
              <ShieldCheck className="w-4 h-4 text-[#D9AD45]" />
              <span>Issued by Bright Future Computer Training Centre, Faridabad</span>
            </div>
          </BubbleCard>
        )}
      </div>
    </div>
  );
}
