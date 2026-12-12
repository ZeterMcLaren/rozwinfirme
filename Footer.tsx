import Logo from '@/components/Logo';
import { FOOTER } from '@/content';

export default function Footer() {
  return (
    <footer className="border-t border-gold/15 bg-ink pb-28 pt-14 md:pb-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 md:flex-row md:items-start md:justify-between md:px-8">
        <div className="flex flex-col gap-4">
          <Logo className="h-10 w-auto" />
          <p className="max-w-xs text-sm text-silver/70">{FOOTER.tagline}</p>
        </div>

        <nav aria-label="Stopka" className="flex flex-col gap-2 sm:flex-row sm:gap-8">
          {FOOTER.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="link-underline inline-flex min-h-[44px] items-center text-sm text-silver/80"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <p className="mx-auto mt-12 max-w-6xl border-t border-gold/10 px-5 pt-6 text-sm text-silver/50 md:px-8">
        {FOOTER.company}
      </p>
    </footer>
  );
}
