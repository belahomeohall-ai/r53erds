import { Leaf } from 'lucide-react';
import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Bela Homeo Hall',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFF6F2] via-[#E2EFE7] to-[#D4E6DA] text-[#0E4D37] p-8 ${className}`}
      >
        <Leaf className="w-8 h-8 mb-3 opacity-80" strokeWidth={1.5} />
        <span className="text-sm font-medium tracking-wide text-center opacity-85">
          {fallbackLabel}
        </span>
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
