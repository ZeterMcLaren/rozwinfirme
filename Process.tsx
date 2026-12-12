import SectionTitle from '@/components/ui/SectionTitle';
import { PROCESS } from '@/content';

export default function Process() {
  return (
    <section id={PROCESS.id} className="scroll-mt-20 border-t border-gold/15 bg-graphite py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionTitle className="reveal">{PROCESS.title}</SectionTitle>

        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {PROCESS.steps.map((step, index) => (
            <li key={step.title} className="reveal border-t border-gold/40 pt-6">
              <span className="font-display text-sm font-semibold text-gold">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="mt-3 font-display text-xl font-semibold text-silver">{step.title}</p>
              <p className="mt-2 text-sm text-silver/80">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
