import { useState, type SyntheticEvent } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  loading?: 'eager' | 'lazy';
  className?: string;
  fallbackLabel?: string;
}

export default function SmartImage({
  src,
  alt,
  width,
  height,
  loading = 'lazy',
  className = '',
  fallbackLabel = 'Podgląd wkrótce',
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-ink/60 text-center text-xs uppercase tracking-[0.2em] text-silver/50 ${className}`}
        style={{ aspectRatio: `${width} / ${height}` }}
      >
        {fallbackLabel}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
      onError={(event: SyntheticEvent<HTMLImageElement>) => {
        event.currentTarget.onerror = null;
        setFailed(true);
      }}
      className={className}
    />
  );
}
