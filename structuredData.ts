import { FAQ, SITE } from '@/content';

export function injectStructuredData() {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        name: SITE.name,
        url: SITE.url,
        description: SITE.description,
        email: SITE.email,
        telephone: SITE.phoneHref,
        areaServed: { '@type': 'Country', name: 'Polska' },
        serviceType: 'Strony internetowe dla firm usługowych',
        founder: { '@type': 'Person', name: 'Dawid' },
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ.items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  };

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
}
