import Portrait from '@/components/Portrait';
import ButtonLink from '@/components/ui/ButtonLink';
import { FOUNDER } from '@/content';

export default function Founder() {
  return (
    <section id={FOUNDER.id} className="scroll-mt-20 border-t border-gold/15 bg-ink py-20 md:py-28">
      <div className="reveal mx-auto grid max-w-6xl items-center gap-16 px-5 md:grid-cols-2 md:gap-20 md:px-8">
        <Portrait
          src={FOUNDER.photo.src}
          alt={FOUNDER.photo.alt}
          width={FOUNDER.photo.width}
          height={FOUNDER.photo.height}
        />

        <div className="flex flex-col justify-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">{FOUNDER.kicker}</p>
          <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight text-silver md:text-5xl">
            {FOUNDER.headline}
          </h2>
          <p className="mt-6">{FOUNDER.paragraph}</p>

          <div className="mt-10">
            <p className="text-silver">{FOUNDER.call.text}</p>
            <ButtonLink href={FOUNDER.call.href} className="mt-6">
              {FOUNDER.call.label}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
