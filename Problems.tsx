import SectionTitle from '@/components/ui/SectionTitle';
import { PROBLEMS } from '@/content';

export default function Problems() {
  return (
    <section aria-labelledby="problemy-tytul" className="border-t border-gold/15 bg-graphite py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionTitle id="problemy-tytul" className="reveal max-w-3xl">
          {PROBLEMS.title}
        </SectionTitle>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-[4px] border border-gold/20 bg-gold/20 sm:grid-cols-2 lg:grid-cols-4">
          {PROBLEMS.items.map((item) => (
            <li key={item.label} className="reveal bg-graphite p-8">
              <p className="font-display text-xl font-semibold text-gold">{item.label}</p>
              <p className="mt-3 text-silver/85">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
