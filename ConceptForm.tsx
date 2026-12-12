import { useState, type FormEvent } from 'react';
import { CONCEPT, WEBHOOK_URL } from '@/content';
import {
  buildConceptPayload,
  validateConcept,
  type ConceptErrors,
  type ConceptValues,
} from '@/lib/conceptForm';

type Status = 'idle' | 'sending' | 'success' | 'preview' | 'error';

const EMPTY_VALUES: ConceptValues = {
  firma: '',
  telefon: '',
  miasto: '',
  kontakt: '',
  zgoda: false,
  zgodaMarketingowa: false,
  website: '',
};

const inputClass =
  'w-full min-h-[44px] rounded-[4px] border border-silver/20 bg-ink px-4 py-3 text-silver placeholder:text-silver/40 transition-colors duration-200 hover:border-silver/35 focus:border-gold focus:outline-none aria-[invalid=true]:border-danger';

const textFields = [
  { name: 'firma', type: 'text', autoComplete: 'organization' },
  { name: 'telefon', type: 'tel', autoComplete: 'tel' },
  { name: 'miasto', type: 'text', autoComplete: 'address-level2' },
  { name: 'kontakt', type: 'email', autoComplete: 'email' },
] as const;

export default function ConceptForm() {
  const [values, setValues] = useState<ConceptValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<ConceptErrors>({});
  const [status, setStatus] = useState<Status>('idle');

  const setField = (name: keyof ConceptValues, value: string | boolean) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;

    const nextErrors = validateConcept(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (values.website) {
      setStatus('success');
      return;
    }

    if (!WEBHOOK_URL) {
      setStatus('preview');
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildConceptPayload(values)),
      });
      if (!response.ok) throw new Error(`Webhook responded with ${response.status}`);
      setStatus('success');
      setValues(EMPTY_VALUES);
    } catch {
      setStatus('error');
    }
  };

  const statusMessage =
    status === 'success'
      ? CONCEPT.success
      : status === 'preview'
        ? CONCEPT.previewNotice
        : status === 'error'
          ? CONCEPT.error
          : null;

  return (
    <form noValidate onSubmit={handleSubmit} className="relative mt-10 space-y-6">
      {textFields.map(({ name, type, autoComplete }) => {
        const field = CONCEPT.fields[name];
        const errorId = `${name}-error`;
        const error = errors[name];
        return (
          <div key={name}>
            <label htmlFor={name} className="block text-sm font-medium text-silver">
              {field.label}
            </label>
            <input
              id={name}
              name={name}
              type={type}
              autoComplete={autoComplete}
              placeholder={field.placeholder}
              value={values[name]}
              onChange={(event) => setField(name, event.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? errorId : undefined}
              className={`mt-2 ${inputClass}`}
            />
            {error && (
              <p id={errorId} className="mt-2 text-sm text-danger">
                {error}
              </p>
            )}
          </div>
        );
      })}

      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Strona</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => setField('website', event.target.value)}
        />
      </div>

      <div>
        <label className="flex min-h-[44px] cursor-pointer items-start gap-3 text-sm text-silver/85">
          <input
            type="checkbox"
            name="zgoda"
            checked={values.zgoda}
            onChange={(event) => setField('zgoda', event.target.checked)}
            aria-invalid={Boolean(errors.zgoda)}
            aria-describedby={errors.zgoda ? 'zgoda-error' : undefined}
            className="mt-0.5 h-5 w-5 shrink-0 accent-[#D5AD62]"
          />
          <span>
            {CONCEPT.consentRequired.before}
            <a href="/polityka-prywatnosci" className="text-gold underline underline-offset-4 hover:text-gold-light">
              {CONCEPT.consentRequired.link}
            </a>
            {CONCEPT.consentRequired.after}
          </span>
        </label>
        {errors.zgoda && (
          <p id="zgoda-error" className="mt-2 text-sm text-danger">
            {errors.zgoda}
          </p>
        )}
      </div>

      <label className="flex min-h-[44px] cursor-pointer items-start gap-3 text-sm text-silver/85">
        <input
          type="checkbox"
          name="zgoda_marketingowa"
          checked={values.zgodaMarketingowa}
          onChange={(event) => setField('zgodaMarketingowa', event.target.checked)}
          className="mt-0.5 h-5 w-5 shrink-0 accent-[#D5AD62]"
        />
        <span>{CONCEPT.consentMarketing}</span>
      </label>

      {/* Cloudflare Turnstile: wstaw widget tutaj po dodaniu klucza witryny. */}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="btn-gold w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {CONCEPT.submitLabel}
      </button>

      <p role="status" aria-live="polite" className="min-h-[1.6em] text-sm">
        {statusMessage && (
          <span className={status === 'error' ? 'text-danger' : status === 'success' ? 'text-gold' : 'text-silver/80'}>
            {statusMessage}
          </span>
        )}
      </p>
    </form>
  );
}
