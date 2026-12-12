import type { ProjectImage } from '@/content';
import SmartImage from '@/components/SmartImage';

interface DevicePreviewProps {
  desktop?: ProjectImage;
  mobile?: ProjectImage;
  altName: string;
  eager?: boolean;
}

export default function DevicePreview({ desktop, mobile, altName, eager = false }: DevicePreviewProps) {
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-[8px] border border-gold/25 bg-graphite shadow-[0_24px_60px_-30px_rgba(0,0,0,0.7)] transition-all duration-500 hover:border-gold/45">
        <div className="flex items-center gap-1.5 border-b border-gold/15 px-4 py-2.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-silver/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-silver/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-silver/25" />
          <span className="ml-4 hidden text-[11px] text-silver/40 sm:inline">
            {altName.toLowerCase().replace(/\s/g, '')}.vercel.app
          </span>
        </div>
        {desktop ? (
          <SmartImage
            src={desktop.src}
            alt={desktop.alt}
            width={desktop.width}
            height={desktop.height}
            loading={eager ? 'eager' : 'lazy'}
            className="block w-full"
            fallbackLabel="Podgląd desktop wkrótce"
          />
        ) : (
          <div className="flex aspect-[16/10] items-center justify-center text-xs uppercase tracking-[0.2em] text-silver/50">
            Podgląd desktop wkrótce
          </div>
        )}
      </div>

      {mobile && (
        <div className="absolute -bottom-6 -right-4 w-[22%] min-w-[96px] max-w-[150px] overflow-hidden rounded-[12px] border border-gold/40 bg-ink shadow-[0_18px_40px_-20px_rgba(0,0,0,0.75)] sm:-right-8 sm:max-w-[170px]">
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1.5 z-10 h-1 w-8 -translate-x-1/2 rounded-full bg-silver/30"
            />
            <SmartImage
              src={mobile.src}
              alt={mobile.alt}
              width={mobile.width}
              height={mobile.height}
              loading={eager ? 'eager' : 'lazy'}
              className="block w-full"
              fallbackLabel="Mobile wkrótce"
            />
          </div>
        </div>
      )}
    </div>
  );
}
