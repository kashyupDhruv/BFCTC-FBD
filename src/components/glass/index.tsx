import { useEffect, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from 'react';
import { X } from 'lucide-react';

/* ============================================================================
   1. BubbleCard — Translucent Liquid-Glass Surface
   ============================================================================ */
interface BubbleCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  accent?: 'blue' | 'gold' | 'ice' | 'indigo';
}

export function BubbleCard({ children, className = '', hover = false, accent = 'blue' }: BubbleCardProps) {
  const accentRing =
    accent === 'gold'
      ? 'hover:border-[#D9AD45]/55'
      : accent === 'ice'
        ? 'hover:border-[#B9E5FF]/60'
        : accent === 'indigo'
          ? 'hover:border-sky-400/55'
          : '';

  return (
    <div className={`bubble-card rounded-2xl ${hover ? `bubble-card-hover ${accentRing}` : ''} ${className}`}>
      {children}
    </div>
  );
}

/* ============================================================================
   2. LiquidButton — Glossy Specular Action Button
   ============================================================================ */
interface LiquidButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'glass' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

export function LiquidButton({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  type = 'button',
  ...rest
}: LiquidButtonProps) {
  const sizeClass =
    size === 'sm'
      ? 'px-3.5 py-2 text-xs rounded-xl'
      : size === 'lg'
        ? 'px-7 py-3.5 text-sm sm:text-base rounded-2xl'
        : 'px-5 py-2.5 text-sm rounded-xl';

  const variantClass =
    variant === 'primary'
      ? 'liquid-btn-primary'
      : variant === 'gold'
        ? 'bg-gradient-to-br from-[#E7C05B] via-[#D9AD45] to-[#B98924] text-[#030B20] border border-[#FFF2C9]/60 shadow-[0_10px_24px_-10px_rgba(217,173,69,0.65),inset_0_1px_0_rgba(255,255,255,0.65)] hover:-translate-y-0.5 transition-all'
        : 'liquid-btn-glass';

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#258BFF] ${sizeClass} ${variantClass} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

/* ============================================================================
   3. BubbleIcon — 3D Translucent Circular Icon Sphere
   ============================================================================ */
interface BubbleIconProps {
  children: ReactNode;
  tone?: 'blue' | 'gold' | 'cyan' | 'indigo';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function BubbleIcon({ children, tone = 'blue', size = 'md', className = '' }: BubbleIconProps) {
  const sizeClass =
    size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-14 h-14' : 'w-11 h-11';

  const toneClass =
    tone === 'gold'
      ? 'bg-gradient-to-br from-[#F7DF9C]/40 via-[#D9AD45]/30 to-[#071B49]/60 border border-[#F5D67B]/55 text-[#8A5F0A] dark:text-[#FFE396]'
      : tone === 'cyan'
        ? 'bg-gradient-to-br from-[#B9E5FF]/45 via-[#38BDF8]/30 to-[#071B49]/60 border border-[#B9E5FF]/55 text-[#035388] dark:text-[#C9EEFF]'
        : tone === 'indigo'
          ? 'bg-gradient-to-br from-[#C7D2FE]/45 via-[#4F7BFF]/30 to-[#071B49]/60 border border-[#B9E5FF]/50 text-[#1E3A8A] dark:text-[#DDE8FF]'
          : 'bg-gradient-to-br from-[#B9E5FF]/45 via-[#258BFF]/35 to-[#071B49]/65 border border-[#B9E5FF]/55 text-[#0738A6] dark:text-[#E5F4FF]';

  return (
    <span
      className={`bubble-icon-orb inline-flex items-center justify-center shrink-0 ${sizeClass} ${toneClass} ${className}`}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}

/* ============================================================================
   4. GlassInput — Illuminated Semi-Transparent Field
   ============================================================================ */
interface GlassInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function GlassInput({ label, error, id, className = '', ...rest }: GlassInputProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={id} className="block text-xs font-semibold text-[#071B49] dark:text-[#B9E5FF]">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`glass-input w-full px-4 py-2.5 text-sm rounded-xl placeholder:text-slate-400 dark:placeholder:text-slate-400/80 ${className}`}
        {...rest}
      />
      {error && <p className="text-xs text-red-600 dark:text-red-300">{error}</p>}
    </div>
  );
}

/* ============================================================================
   5. GlassStatCard — Floating Metric Bubble
   ============================================================================ */
interface GlassStatCardProps {
  value: string | number;
  label: string;
  sublabel?: string;
  accent?: 'blue' | 'gold';
}

export function GlassStatCard({ value, label, sublabel, accent = 'blue' }: GlassStatCardProps) {
  return (
    <div className="bubble-card rounded-2xl p-4 sm:p-5 space-y-1">
      <p
        className={`font-display text-2xl sm:text-3xl font-extrabold tabular-nums tracking-tight ${
          accent === 'gold'
            ? 'text-[#B58218] dark:text-[#F4CE6A]'
            : 'text-[#071B49] dark:text-[#B9E5FF]'
        }`}
      >
        {value}
      </p>
      <p className="text-xs font-semibold text-[#071B49] dark:text-white">{label}</p>
      {sublabel && <p className="text-[11px] text-slate-600 dark:text-slate-300">{sublabel}</p>}
    </div>
  );
}

/* ============================================================================
   6. FloatingSphere — Decorative 3D Translucent Bubble (Always non-blocking)
   ============================================================================ */
interface FloatingSphereProps {
  size: number;
  className?: string;
  variant?: 'slow' | 'drift' | 'static';
  tint?: 'blue' | 'ice' | 'gold';
}

export function FloatingSphere({
  size,
  className = '',
  variant = 'slow',
  tint = 'blue',
}: FloatingSphereProps) {
  const animClass =
    variant === 'slow' ? 'animate-bubble-slow' : variant === 'drift' ? 'animate-bubble-drift' : '';
  const tintStyle =
    tint === 'gold'
      ? {
          width: size,
          height: size,
          background:
            'radial-gradient(circle at 28% 24%, rgba(255,255,255,0.68) 0%, rgba(244,206,106,0.34) 28%, rgba(217,173,69,0.16) 62%, rgba(7,27,73,0.08) 100%)',
          borderColor: 'rgba(244, 206, 106, 0.35)',
        }
      : tint === 'ice'
        ? {
            width: size,
            height: size,
            background:
              'radial-gradient(circle at 28% 22%, rgba(255,255,255,0.82) 0%, rgba(185,229,255,0.44) 28%, rgba(37,139,255,0.16) 68%, rgba(7,27,73,0.06) 100%)',
          }
        : { width: size, height: size };

  return (
    <div
      aria-hidden="true"
      style={tintStyle}
      className={`bubble-sphere pointer-events-none select-none ${animClass} ${className}`}
    />
  );
}

/* ============================================================================
   7. GlassModal — Frosted Liquid Dialog
   ============================================================================ */
interface GlassModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  maxWidthClass?: string;
}

export function GlassModal({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidthClass = 'max-w-2xl',
}: GlassModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 bg-[#030B20]/75 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className={`bubble-card w-full ${maxWidthClass} rounded-3xl overflow-hidden shadow-2xl my-auto`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#071B49]/10 dark:border-[#B9E5FF]/15">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#071B49] dark:text-white">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs text-slate-600 dark:text-[#B9E5FF]/80 mt-0.5">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-500 dark:text-[#B9E5FF] hover:bg-[#258BFF]/15 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 max-h-[82vh] overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}

/* ============================================================================
   8. GlassNotification — Floating Notice / Status Surface
   ============================================================================ */
interface GlassNotificationProps {
  title: string;
  body: string;
  meta?: string;
  tone?: 'info' | 'gold' | 'success';
}

export function GlassNotification({ title, body, meta, tone = 'info' }: GlassNotificationProps) {
  const accentText =
    tone === 'gold'
      ? 'text-[#B58218] dark:text-[#F4CE6A]'
      : tone === 'success'
        ? 'text-emerald-700 dark:text-emerald-300'
        : 'text-[#105EE8] dark:text-[#B9E5FF]';

  return (
    <article className="bubble-card rounded-2xl p-5 space-y-2">
      {meta && <p className={`text-xs font-medium ${accentText}`}>{meta}</p>}
      <h3 className="font-display text-base font-bold text-[#071B49] dark:text-white">{title}</h3>
      <p className="text-sm text-slate-600 dark:text-slate-200/90 leading-relaxed">{body}</p>
    </article>
  );
}

/* ============================================================================
   9. GlassSidebar — Reusable Frosted Sidebar Container
   ============================================================================ */
interface GlassSidebarProps {
  children: ReactNode;
  className?: string;
}

export function GlassSidebar({ children, className = '' }: GlassSidebarProps) {
  return (
    <aside className={`bubble-card rounded-3xl p-5 space-y-4 ${className}`}>
      {children}
    </aside>
  );
}
