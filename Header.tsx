import { useState } from 'react';
import ContactDialog from '@/components/ContactDialog';
import Logo from '@/components/Logo';
import ButtonLink from '@/components/ui/ButtonLink';
import { CONTACT_DIALOG, HEADER_CTA, NAV_LINKS } from '@/content';

export default function Header() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-gold/15 bg-ink">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-5 md:h-24 md:gap-6 md:px-8">
        <a href="#top" aria-label="Rozwiń Firmę, na górę strony" className="shrink-0 rounded-[2px]">
          <Logo />
        </a>

        <div className="flex items-center gap-4 lg:gap-8">
          <nav aria-label="Główna nawigacja" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="link-underline inline-flex min-h-[44px] items-center text-sm text-silver/80"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="link-underline inline-flex min-h-[44px] items-center text-sm text-silver/80"
                >
                  {CONTACT_DIALOG.openLabel}
                </button>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => setContactOpen(true)}
            className="btn-outline min-h-[44px] px-4 py-2 text-sm lg:hidden"
          >
            {CONTACT_DIALOG.openLabel}
          </button>

          <ButtonLink href={HEADER_CTA.href} className="hidden px-5 py-2.5 xl:inline-flex">
            {HEADER_CTA.label}
          </ButtonLink>
        </div>
      </div>

      <ContactDialog open={contactOpen} onClose={() => setContactOpen(false)} />
    </header>
  );
}
