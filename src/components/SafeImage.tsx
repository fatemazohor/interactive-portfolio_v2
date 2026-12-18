import React, { useState } from 'react';
import { Layers } from 'lucide-react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackClassName?: string;
  fallbackLabel?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackClassName = '',
  fallbackLabel,
  ...rest
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || '3D artwork preview'}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#181B20] via-[#111317] to-[#0C0C0C] text-[#D7E2EA]/70 border border-[#D7E2EA]/15 ${className} ${fallbackClassName}`}
      >
        <Layers className="w-6 h-6 text-[#BBCCD7]/60" aria-hidden="true" />
        {(fallbackLabel || alt) && (
          <span className="text-xs uppercase tracking-widest text-center px-4 text-[#D7E2EA]/60">
            {fallbackLabel || alt}
          </span>
        )}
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
      {...rest}
    />
  );
};
