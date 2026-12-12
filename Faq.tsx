import { ChevronDown } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import { FAQ } from '@/content';

export default function Faq() {
  return (
    <section id={FAQ.id} className="scroll-mt-20 border-t border-gold/15 bg-ink py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-12 md:gap-8 md:px-8">
        <div className="reveal md:col-span-4">
          <SectionTitle>{FAQ.title}</SectionTitle>
        </div>

        <div className="reveal md:col-span-7 md:col-start-6">
          {FAQ.items.map((item) => (
            <details key={item.question} className="group border-t border-gold/15 last:border-b">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-lg text-silver transition-colors duration-200 hover:text-gold [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-gold transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className="pb-6 pr-10 text-silver/80">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
