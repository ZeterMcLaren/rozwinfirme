import DevicePreview from '@/components/DevicePreview';
import Portrait from '@/components/Portrait';
import ButtonLink from '@/components/ui/ButtonLink';
import { FOUNDER, HERO, HERO_PHOTO, PRIMARY_CTA, PROJECTS } from '@/content';

export default function Hero() {
  const previewProject = PROJECTS.items.find((p) => p.id === HERO.previewProjectId) ?? PROJECTS.items[0];

  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 -top-48 -z-10 h-[640px] w-[640px] bg-[radial-gradient(closest-side,rgba(160,28,28,0.16),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 -top-40 -z-10 h-[560px] w-[560px] bg-[radial-gradient(closest-side,rgba(150,155,165,0.14),transparent)]"
      />

      <div className="mx-auto grid max-w-6xl gap-16 px-5 pb-24 pt-16 md:grid-cols-2 md:items-center md:gap-12 md:px-8 md:pb-28 md:pt-20">
        <div className="fade-in">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">{HERO.kicker}</p>
          <h1 className="mt-6 font-display text-[2.5rem] font-bold leading-[1.15] tracking-tight text-silver sm:text-6xl lg:text-[4.25rem]">
            {HERO.headlineLead}{' '}
            <span className="gold-text">{HERO.headlineAccent}</span>
          </h1>
          <p className="mt-6 max-w-xl text-silver/80">{HERO.sub}</p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={PRIMARY_CTA.href}>{PRIMARY_CTA.label}</ButtonLink>
            <ButtonLink href={HERO.secondaryCta.href} variant="secondary">
              {HERO.secondaryCta.label}
            </ButtonLink>
          </div>
          <p className="mt-5 text-sm text-silver/70">{HERO.reassurance}</p>
        </div>

        <div className="fade-in-delay">
          {HERO_PHOTO ? (
            <Portrait
              src={FOUNDER.photo.src}
              alt={FOUNDER.photo.alt}
              width={FOUNDER.photo.width}
              height={FOUNDER.photo.height}
              loading="eager"
            />
          ) : (
            <div className="relative">
              <DevicePreview
                desktop={previewProject.desktop}
                mobile={previewProject.mobile}
                altName={previewProject.name}
                eager
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
