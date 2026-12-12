import { Clock, Mail, Phone } from 'lucide-react';
import ConceptForm from '@/components/ConceptForm';
import SectionTitle from '@/components/ui/SectionTitle';
import { CONCEPT, SITE } from '@/content';

const CONTACT_ITEMS = [
  { icon: Mail, label: SITE.email, href: `mailto:${SITE.email}` },
  { icon: Phone, label: SITE.phone, href: `tel:${SITE.phoneHref}` },
  { icon: Clock, label: SITE.hours, href: null },
] as const;

export default function Concept() {
  return (
    <section id={CONCEPT.id} aria-labelledby="koncepcja-tytul" className="scroll-mt-20 bg-graphite py-20 md:py-28">
      <div className="reveal mx-auto grid max-w-6xl gap-16 px-5 md:grid-cols-[1.4fr_1fr] md:gap-16 md:px-8">
        <div>
          <SectionTitle id="koncepcja-tytul">{CONCEPT.title}</SectionTitle>
          <p className="mt-5 text-lg text-silver/85">{CONCEPT.sub}</p>
          <ConceptForm />
        </div>

        <aside className="md:pt-24">
          <ul className="space-y-6 border-t border-gold/25 pt-8">
            {CONTACT_ITEMS.map(({ icon: Icon, label, href }) => (
              <li key={label} className="flex items-center gap-4">
                <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
                {href ? (
                  <a href={href} className="link-underline inline-flex min-h-[44px] items-center text-silver">
                    {label}
                  </a>
                ) : (
                  <span className="text-silver">{label}</span>
                )}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
