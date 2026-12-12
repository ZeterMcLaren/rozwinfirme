import SectionTitle from '@/components/ui/SectionTitle';
import { DELIVERABLES } from '@/content';

export default function Deliverables() {
  return (
    <section id={DELIVERABLES.id} className="scroll-mt-20 bg-ink py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionTitle className="reveal">{DELIVERABLES.title}</SectionTitle>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-[4px] border border-gold/20 bg-gold/20 sm:grid-cols-2 lg:grid-cols-3">
          {DELIVERABLES.items.map(({ label, text, icon: Icon }) => (
            <li key={label} className="reveal flex flex-col gap-4 bg-graphite p-6 md:p-8">
              <Icon aria-hidden="true" className="h-6 w-6 text-gold" strokeWidth={1.25} />
              <p className="font-semibold text-silver">{label}</p>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
