import {Layers} from 'lucide-react';
import {useState} from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#1A1E5A] via-[#27266B] to-[#046BD2] p-6 text-center text-white ${className}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="h-7 w-7 opacity-80" strokeWidth={1.5} />
        <span className="text-xs font-medium tracking-wide opacity-90">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
