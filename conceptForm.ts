import { CONCEPT } from '@/content';

export interface ConceptValues {
  firma: string;
  telefon: string;
  miasto: string;
  kontakt: string;
  zgoda: boolean;
  zgodaMarketingowa: boolean;
  website: string;
}

export type ConceptErrors = Partial<Record<'firma' | 'telefon' | 'miasto' | 'kontakt' | 'zgoda', string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^(\+48)?\d{9}$/;

export function normalizePhone(value: string): string {
  return value.replace(/[\s-]/g, '');
}

export function validateConcept(values: ConceptValues): ConceptErrors {
  const errors: ConceptErrors = {};
  if (!values.firma.trim()) errors.firma = CONCEPT.validation.firma;
  if (!PHONE_PATTERN.test(normalizePhone(values.telefon))) errors.telefon = CONCEPT.validation.telefon;
  if (!values.miasto.trim()) errors.miasto = CONCEPT.validation.miasto;
  if (!EMAIL_PATTERN.test(values.kontakt.trim())) errors.kontakt = CONCEPT.validation.kontakt;
  if (!values.zgoda) errors.zgoda = CONCEPT.validation.zgoda;
  return errors;
}

export function buildConceptPayload(values: ConceptValues) {
  const params = new URLSearchParams(window.location.search);
  return {
    firma: values.firma.trim(),
    telefon: normalizePhone(values.telefon),
    miasto: values.miasto.trim(),
    kontakt: values.kontakt.trim(),
    zgoda: true,
    zgoda_marketingowa: values.zgodaMarketingowa,
    website: values.website,
    utm_source: params.get('utm_source') ?? '',
    utm_medium: params.get('utm_medium') ?? '',
    utm_campaign: params.get('utm_campaign') ?? '',
    strona: window.location.href,
    czas: new Date().toISOString(),
  };
}
