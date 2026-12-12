import { PILLARS } from '@/content';
import SectionTitle from '@/components/ui/SectionTitle';

export default function Pillars() {
  return (
    <section id={PILLARS.id} className="scroll-mt-20 bg-ink py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionTitle className="reveal max-w-3xl">{PILLARS.title}</SectionTitle>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-[4px] border border-gold/20 bg-gold/20 sm:grid-cols-2">
          {PILLARS.items.map(({ label, text, icon: Icon }) => (
            <li key={label} className="reveal flex items-start gap-5 bg-graphite p-8 md:p-10">
              <Icon aria-hidden="true" className="mt-1 h-7 w-7 shrink-0 text-gold" strokeWidth={1.25} />
              <div>
                <p className="font-semibold text-silver">{label}</p>
                <p className="mt-1">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
