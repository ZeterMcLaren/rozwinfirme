import ButtonLink from '@/components/ui/ButtonLink';
import { PRIMARY_CTA } from '@/content';

export default function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/20 bg-ink/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <ButtonLink href={PRIMARY_CTA.href} className="w-full px-4">
        {PRIMARY_CTA.label}
      </ButtonLink>
    </div>
  );
}
