import ButtonLink from '@/components/ui/ButtonLink';
import Footer from '@/components/Footer';
import Logo from '@/components/Logo';
import { PRIVACY } from '@/content';

export default function PrivacyPage() {
  return (
    <div>
      <header className="border-b border-gold/15 bg-ink">
        <div className="mx-auto flex h-20 max-w-6xl md:h-24 items-center justify-between gap-6 px-5 md:px-8">
          <a href="/" aria-label="Rozwiń Firmę, strona główna" className="shrink-0 rounded-[2px]">
            <Logo />
          </a>
          <ButtonLink href="/" variant="secondary" className="px-5 py-2.5">
            {PRIVACY.backLabel}
          </ButtonLink>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-silver md:text-5xl">{PRIVACY.title}</h1>
        <p className="mt-6 inline-block border border-gold/40 px-4 py-2 text-sm text-gold">{PRIVACY.draftNotice}</p>

        <div className="mt-12 space-y-12">
          {PRIVACY.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl font-semibold text-silver">{section.heading}</h2>
              <div className="mt-4 space-y-4">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
