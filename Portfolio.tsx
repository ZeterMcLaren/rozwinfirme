import { ArrowUpRight } from 'lucide-react';
import DevicePreview from '@/components/DevicePreview';
import { PORTFOLIO, PROJECTS, type Project } from '@/content';

function PortfolioItem({ project, index }: { project: Project; index: number }) {
  if (!project.url || !project.description) return null;
  const isReversed = index % 2 === 1;

  return (
    <article className="reveal grid gap-10 md:grid-cols-12 md:items-center md:gap-12">
      <div className={`md:col-span-7 ${isReversed ? 'md:order-2' : ''}`}>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group block rounded-[8px] focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          aria-label={`Otwórz podgląd strony ${project.name} w nowej karcie`}
        >
          <DevicePreview desktop={project.desktop} mobile={project.mobile} altName={project.name} eager={index === 0} />
        </a>
      </div>

      <div className={`md:col-span-5 ${isReversed ? 'md:order-1' : ''}`}>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{project.direction}</p>
        <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight text-silver md:text-4xl">
          {project.name}
        </h3>
        <p className="mt-5 text-lg text-silver/80">{project.description}</p>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-gold transition-colors duration-200 hover:text-gold-light"
          >
            {PORTFOLIO.ctaLabel}
            <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <span className="rounded-[2px] border border-silver/15 px-2.5 py-1 text-[11px] uppercase tracking-[0.12em] text-silver/60">
            {PORTFOLIO.badge}
          </span>
        </div>
      </div>
    </article>
  );
}

export default function Portfolio() {
  const featured = PROJECTS.items.filter((p) => p.url && p.description);

  return (
    <section id={PORTFOLIO.id} className="scroll-mt-20 border-t border-gold/15 bg-graphite py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="reveal max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Portfolio</p>
          <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-silver sm:text-4xl md:text-5xl">
            {PORTFOLIO.title}
          </h2>
          <p className="mt-6 text-lg text-silver/80">{PORTFOLIO.sub}</p>
        </div>

        <div className="mt-16 space-y-20 md:mt-24 md:space-y-28">
          {featured.map((project, index) => (
            <PortfolioItem key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
