import { useState } from 'react';
import { GraduationCap } from 'lucide-react';

interface SafeImageProps {
  src?: string | null;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({ src, alt, className = '', fallbackTitle }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#071B49] via-[#0E2A6B] to-[#030B20] text-[#F7F9FF] p-6 text-center ${className}`}
      >
        <GraduationCap className="w-8 h-8 text-[#D9AD45] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide text-[#EAF2FF]/90 max-w-[180px] truncate">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
