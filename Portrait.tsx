interface PortraitProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  loading?: 'eager' | 'lazy';
}

export default function Portrait({ src, alt, width, height, loading = 'lazy' }: PortraitProps) {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-20 h-80 w-80 bg-[radial-gradient(closest-side,rgba(160,28,28,0.16),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-16 h-72 w-72 bg-[radial-gradient(closest-side,rgba(150,155,165,0.14),transparent)]"
      />
      <figure className="relative z-10 overflow-hidden border border-gold">
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding="async"
          className="block aspect-[4/5] w-full object-cover [filter:saturate(0.8)_contrast(1.05)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent"
        />
      </figure>
    </div>
  );
}
