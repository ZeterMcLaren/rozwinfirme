import { useEffect, useRef } from 'react';
import { Mail, Phone, X } from 'lucide-react';
import { CONTACT_DIALOG, SITE } from '@/content';

interface ContactDialogProps {
  open: boolean;
  onClose: () => void;
}

export default function ContactDialog({ open, onClose }: ContactDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      aria-labelledby="kontakt-tytul"
      className="m-auto w-[calc(100%-2.5rem)] max-w-md rounded-[6px] border border-gold/30 bg-graphite p-0 text-silver shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] backdrop:bg-ink/80 backdrop:backdrop-blur-sm"
    >
      <div className="relative p-8 md:p-10">
        <button
          type="button"
          onClick={onClose}
          aria-label={CONTACT_DIALOG.closeLabel}
          className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center text-silver/70 transition-colors duration-200 hover:text-gold"
        >
          <X aria-hidden="true" className="h-5 w-5" />
        </button>

        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">{CONTACT_DIALOG.kicker}</p>
        <h2 id="kontakt-tytul" className="mt-4 font-display text-3xl font-semibold tracking-tight text-silver">
          {CONTACT_DIALOG.name}
        </h2>

        <ul className="mt-8 space-y-2">
          <li>
            <a
              href={`mailto:${SITE.email}`}
              className="link-underline inline-flex min-h-[44px] items-center gap-3 text-silver"
            >
              <Mail aria-hidden="true" className="h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
              {SITE.email}
            </a>
          </li>
          <li>
            <a
              href={`tel:${SITE.phoneHref}`}
              className="link-underline inline-flex min-h-[44px] items-center gap-3 text-silver"
            >
              <Phone aria-hidden="true" className="h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
              {SITE.phone}
            </a>
          </li>
        </ul>

        <p className="mt-8 border-t border-gold/20 pt-6 text-silver/80">{CONTACT_DIALOG.note}</p>
      </div>
    </dialog>
  );
}
