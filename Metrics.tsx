import SectionTitle from '@/components/ui/SectionTitle';
import { METRICS } from '@/content';

export default function Metrics() {
  return (
    <section id={METRICS.id} className="scroll-mt-20 bg-ink py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="reveal max-w-3xl">
          <SectionTitle>{METRICS.title}</SectionTitle>
          <p className="mt-6 text-lg text-silver/80">{METRICS.intro}</p>
        </div>

        <ul className="reveal mt-14 grid gap-px overflow-hidden rounded-[4px] border border-gold/20 bg-gold/20 sm:grid-cols-2 lg:grid-cols-3">
          {METRICS.items.map((item) => (
            <li key={item} className="flex items-center gap-4 bg-graphite p-6 md:p-8">
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <p className="text-silver">{item}</p>
            </li>
          ))}
        </ul>

        <p className="reveal mt-10 max-w-2xl text-silver/80">{METRICS.note}</p>
      </div>
    </section>
  );
}
