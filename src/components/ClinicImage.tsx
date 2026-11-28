import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  aspectClassName?: string;
}

export function ClinicImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  aspectClassName = '',
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-teal-50/60 border border-slate-200 text-slate-500 p-6 text-center ${aspectClassName} ${className}`}
      >
        <ImageOff className="w-6 h-6 text-teal-700/70 mb-2" aria-hidden="true" />
        <span className="text-sm font-medium text-slate-700">{fallbackTitle}</span>
        <span className="text-xs text-slate-500 mt-1">Shine Dental Clinic</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
