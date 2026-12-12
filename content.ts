import type { LucideIcon } from 'lucide-react';
import {
  ChartLine,
  FileText,
  LayoutTemplate,
  Phone,
  Search,
  Smartphone,
  UserRound,
  Workflow,
} from 'lucide-react';

export const HERO_PHOTO = false;

export const WEBHOOK_URL = import.meta.env.VITE_WEBHOOK_URL ?? '';

export const SITE = {
  url: 'https://rozwinfirme.pl/',
  name: 'Rozwiń Firmę',
  email: 'dawid@rozwinfirme.pl',
  phone: '666 619 846',
  phoneHref: '+48666619846',
  hours: 'Pon–Pt 8:00–17:00',
  city: 'Kraków',
  region: 'Małopolska',
  description: 'Strony internetowe dla firm usługowych. Bezpłatna koncepcja strony dla Twojej firmy.',
} as const;

export const NAV_LINKS = [
  { label: 'Dlaczego ja', href: '#dlaczego' },
  { label: 'Projekty', href: '#projekty' },
  { label: 'Jak pracuję', href: '#jak-pracuje' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const PRIMARY_CTA = {
  label: 'Zobacz bezpłatną koncepcję swojej strony',
  href: '#koncepcja',
} as const;

export const HEADER_CTA = {
  label: 'Zobacz bezpłatną koncepcję',
  href: '#koncepcja',
} as const;

export const HERO = {
  kicker: 'Strony internetowe dla firm usługowych',
  headlineLead: 'Pokaż klientom, dlaczego warto wybrać',
  headlineAccent: 'Twoją firmę.',
  sub: 'Projektuję strony internetowe, które pomagają firmom lepiej prezentować ofertę, budować zaufanie i ułatwiać klientom kontakt.',
  secondaryCta: { label: 'Zobacz przykładowe strony', href: '#projekty' },
  reassurance: 'Bezpłatnie, bez zobowiązań. Kraków, Małopolska i cała Polska.',
  previewProjectId: 'aeris-dom',
} as const;

export const FOUNDER = {
  id: 'dawid',
  kicker: 'KIM JESTEM',
  headline: 'Cześć, jestem Dawid.',
  paragraph:
    'Projektuję strony internetowe i rozwiązania online dla firm usługowych. Pomagam firmom lepiej prezentować swoją ofertę, budować profesjonalny wizerunek i ułatwiać klientom kontakt.',
  call: {
    text: 'Zadzwoń do mnie, chętnie porozmawiam o stronie Twojej firmy.',
    label: 'Zadzwoń 666 619 846',
    href: 'tel:+48666619846',
  },
  photo: {
    src: '/david-kesek.webp',
    alt: 'Dawid Kęsek, założyciel Rozwiń Firmę',
    width: 900,
    height: 1200,
  },
} as const;

export const PROBLEMS = {
  id: 'problemy',
  title: 'Co sprawia, że strona nie zdobywa zapytań?',
  items: [
    { label: 'Niejasna oferta', text: 'Klient nie wie od razu, czym zajmuje się firma.' },
    { label: 'Brak zaufania', text: 'Strona nie pokazuje realizacji ani powodów, by wybrać tę firmę.' },
    { label: 'Trudny kontakt', text: 'Numer telefonu i formularz są trudno dostępne.' },
    { label: 'Słaba wersja mobilna', text: 'Strona jest niewygodna na telefonie.' },
  ],
} as const;

export interface IconItem {
  text: string;
  icon: LucideIcon;
}

export interface LabelItem {
  label: string;
  text: string;
  icon: LucideIcon;
}

export const PILLARS: { id: string; title: string; items: LabelItem[] } = {
  id: 'dlaczego',
  title: 'Strona dopasowana do Twojej firmy.',
  items: [
    { label: 'Indywidualny projekt', text: 'Wygląd i układ dopasowane do branży i charakteru firmy.', icon: UserRound },
    { label: 'Jasna prezentacja oferty', text: 'Klient szybko rozumie, czym zajmuje się firma.', icon: LayoutTemplate },
    { label: 'Wygodny kontakt', text: 'Telefon i formularz są łatwo dostępne.', icon: Phone },
    { label: 'Możliwość rozwoju', text: 'Stronę można rozbudować o SEO i automatyzacje.', icon: Workflow },
  ],
};

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  id: string;
  name: string;
  direction: string;
  branza?: string;
  description?: string;
  url?: string;
  desktop?: ProjectImage;
  mobile?: ProjectImage;
}

export const PORTFOLIO = {
  id: 'projekty',
  title: 'Zobacz przykładowe strony.',
  sub: 'Każda firma jest inna. Dlatego pokazuję różne kierunki projektowe i możliwości prezentacji oferty.',
  badge: 'Projekt przykładowy',
  ctaLabel: 'Zobacz podgląd',
} as const;

export const PROJECTS = {
  items: [
    {
      id: 'termopunkt',
      name: 'TermoPunkt',
      direction: 'Engineering / Professional',
      branza: 'HVAC',
      description: 'Techniczny i profesjonalny projekt podkreślający kompetencje firmy HVAC.',
      url: 'https://termopunkt.vercel.app',
      desktop: {
        src: '/screenshots/termopunkt-desktop.webp',
        alt: 'Podgląd strony TermoPunkt na komputerze',
        width: 1200,
        height: 792,
      },
      mobile: {
        src: '/screenshots/termopunkt-mobile.webp',
        alt: 'Podgląd strony TermoPunkt na telefonie',
        width: 600,
        height: 1301,
      },
    },
    {
      id: 'termoklimat',
      name: 'TermoKlimat',
      direction: 'Engineering / Professional',
      branza: 'HVAC',
      description: 'Techniczny i profesjonalny projekt podkreślający kompetencje firmy HVAC.',
      url: 'https://v0-thermoflow.vercel.app',
      desktop: {
        src: '/screenshots/termoklimat-desktop.webp',
        alt: 'Podgląd strony TermoKlimat na komputerze',
        width: 1200,
        height: 792,
      },
      mobile: {
        src: '/screenshots/termoklimat-mobile.webp',
        alt: 'Podgląd strony TermoKlimat na telefonie',
        width: 600,
        height: 1301,
      },
    },
    {
      id: 'aeris-dom',
      name: 'Aeris Dom',
      direction: 'Premium Living',
      branza: 'HVAC',
      description: 'Elegancka koncepcja dla firm stawiających na komfort i estetykę.',
      url: 'https://aerisdom.vercel.app',
      desktop: {
        src: '/screenshots/aeris-dom-desktop.webp',
        alt: 'Podgląd strony Aeris Dom na komputerze',
        width: 1200,
        height: 792,
      },
      mobile: {
        src: '/screenshots/aeris-dom-mobile.webp',
        alt: 'Podgląd strony Aeris Dom na telefonie',
        width: 600,
        height: 1301,
      },
    },
    {
      id: 'klimaro',
      name: 'Klimaro',
      direction: 'Modern / Conversion-focused',
      branza: 'HVAC',
      description: 'Nowoczesny projekt z mocnym przekazem, czytelną ofertą i orientacją na zapytania.',
      url: 'https://v0-klimarokrakow.vercel.app',
      desktop: {
        src: '/screenshots/klimaro-desktop.webp',
        alt: 'Podgląd strony Klimaro na komputerze',
        width: 1200,
        height: 792,
      },
      mobile: {
        src: '/screenshots/klimaro-mobile.webp',
        alt: 'Podgląd strony Klimaro na telefonie',
        width: 600,
        height: 1301,
      },
    },
  ] as Project[],
};

export const DELIVERABLES: { id: string; title: string; items: LabelItem[] } = {
  id: 'co-obejmuje',
  title: 'Co obejmuje strona?',
  items: [
    { label: 'Projekt dopasowany do firmy', text: 'Wygląd i układ przygotowane pod konkretną działalność.', icon: LayoutTemplate },
    { label: 'Wersja na komputer i telefon', text: 'Responsywna strona na różnych urządzeniach.', icon: Smartphone },
    { label: 'Prezentacja usług', text: 'Czytelna oferta i najważniejsze informacje.', icon: FileText },
    { label: 'Formularz kontaktowy', text: 'Prosty sposób na kontakt z firmą.', icon: Phone },
    { label: 'Podstawy SEO', text: 'Techniczna struktura i przygotowanie do indeksowania.', icon: Search },
    { label: 'Pomiar efektów', text: 'Możliwość sprawdzania ruchu, kliknięć i zapytań.', icon: ChartLine },
  ],
};

export interface ProcessStep {
  title: string;
  text: string;
}

export const PROCESS: { id: string; title: string; steps: ProcessStep[] } = {
  id: 'jak-pracuje',
  title: 'Od pierwszej rozmowy do publikacji strony.',
  steps: [
    { title: 'Poznaję Twoją firmę', text: 'Rozmawiamy o działalności, usługach i klientach.' },
    { title: 'Przygotowuję koncepcję', text: 'Pokazuję propozycję wyglądu i prezentacji oferty.' },
    { title: 'Tworzę stronę', text: 'Przygotowuję treści, podstrony i wersję mobilną.' },
    { title: 'Wdrażam i publikuję', text: 'Podłączamy domenę i uruchamiamy stronę.' },
    { title: 'Sprawdzamy efekty', text: 'Analizujemy dane i działanie strony po publikacji.' },
  ],
};

export const METRICS: { id: string; title: string; intro: string; items: string[]; note: string } = {
  id: 'pomiar',
  title: 'Po publikacji sprawdzamy wyniki, nie zgadujemy.',
  intro:
    'Po odpowiedniej konfiguracji analityki możemy sprawdzać, co robią odwiedzający i jak zmienia się widoczność firmy w Google.',
  items: [
    'Odwiedziny strony',
    'Kliknięcia w numer telefonu',
    'Wysłane formularze',
    'Ruch z Google',
    'Wyświetlenia i kliknięcia w wyszukiwarce',
    'Widoczność na wybrane frazy',
  ],
  note: 'SEO wymaga czasu. Nie gwarantuję konkretnych pozycji w Google. Możemy natomiast mierzyć postępy i pokazywać rzeczywiste dane.',
};

export const FAQ = {
  id: 'faq',
  title: 'Najczęstsze pytania',
  items: [
    {
      question: 'Ile trwa stworzenie strony?',
      answer: 'Zwykle około 7 dni od momentu, gdy mam wszystkie materiały.',
    },
    {
      question: 'Ile kosztuje strona internetowa?',
      answer: 'Od 1 990 zł jednorazowo plus 199 zł miesięcznie. Płatność w dwóch ratach 50/50.',
    },
    {
      question: 'Czy przygotowanie koncepcji jest bezpłatne?',
      answer: 'Tak, przygotowuję koncepcję bezpłatnie i bez zobowiązań.',
    },
    {
      question: 'Co jeśli nie spodoba mi się koncepcja?',
      answer: 'Wystarczy napisać, że nie chcesz kontynuować. Nie ponosisz żadnych kosztów.',
    },
    {
      question: 'Czy gwarantujesz wysoką pozycję w Google?',
      answer: 'Nie. Nikt nie kontroluje wyników wyszukiwania. Mogę poprawić widoczność i pokazać konkretne dane.',
    },
    {
      question: 'Kto jest właścicielem domeny i strony?',
      answer: 'Ty. Domena i strona są zarejestrowane na Ciebie.',
    },
    {
      question: 'Co z moją obecną stroną?',
      answer: 'Zostaje aktywna dopóty, dopóki nowa nie będzie gotowa do publikacji.',
    },
    {
      question: 'Co dzieje się z moimi danymi?',
      answer: 'Używam ich tylko do przygotowania koncepcji i kontaktu. Szczegóły są w polityce prywatności.',
    },
    {
      question: 'Czy mogę później rozwijać stronę?',
      answer: 'Tak. Stronę można rozbudować o dodatkowe podstrony, SEO i automatyzacje.',
    },
  ],
} as const;

export const CONCEPT = {
  id: 'koncepcja',
  title: 'Zobacz, jak może wyglądać strona Twojej firmy.',
  sub: 'Bezpłatna, indywidualna koncepcja. Bez zobowiązań.',
  submitLabel: 'Zamów bezpłatną koncepcję',
  fields: {
    firma: { label: 'Nazwa firmy', placeholder: 'Nazwa Twojej firmy' },
    telefon: { label: 'Numer telefonu', placeholder: '666 619 846' },
    miasto: { label: 'Miasto lub obszar działania', placeholder: 'np. Kraków, Małopolska' },
    kontakt: { label: 'Adres e-mail', placeholder: 'kontakt@twojafirma.pl' },
  },
  consentRequired: {
    before: 'Zgadzam się na przetwarzanie moich danych w celu przygotowania koncepcji i odpowiedzi (',
    link: 'polityka prywatności',
    after: ').',
  },
  consentMarketing: 'Chcę otrzymywać od Rozwiń Firmę wiadomości o usługach.',
  validation: {
    firma: 'Podaj nazwę firmy.',
    telefon: 'Podaj poprawny numer telefonu, np. 666 619 846.',
    miasto: 'Podaj miasto lub obszar działania.',
    kontakt: 'Podaj poprawny adres e-mail.',
    zgoda: 'Zaznacz zgodę na przetwarzanie danych.',
  },
  previewNotice: 'Tryb podglądu: formularz nie wysyła jeszcze danych.',
  success: 'Dziękuję! Koncepcję dostaniesz w ciągu 24 godzin w dni robocze.',
  error: 'Nie udało się wysłać. Napisz na dawid@rozwinfirme.pl.',
} as const;

export const CONTACT_DIALOG = {
  openLabel: 'Kontakt',
  kicker: 'KONTAKT',
  name: 'Dawid Kęsek',
  note: 'Kontaktuję się personalnie w ciągu 24 godzin.',
  closeLabel: 'Zamknij',
} as const;

export const FOOTER = {
  tagline: 'Strony internetowe dla firm usługowych.',
  links: [
    { label: 'Projekty', href: '/#projekty' },
    { label: 'FAQ', href: '/#faq' },
    { label: 'Polityka prywatności', href: '/polityka-prywatnosci' },
  ],
  company: 'Rozwiń Firmę',
} as const;

export const PRIVACY = {
  title: 'Polityka prywatności',
  draftNotice: 'Wersja robocza. Dane w nawiasach do uzupełnienia przed publikacją.',
  backLabel: 'Wróć na stronę główną',
  sections: [
    {
      heading: 'Administrator danych',
      paragraphs: [
        'Rozwiń Firmę',
        `Kontakt: ${SITE.email}, tel. ${SITE.phone}.`,
      ],
    },
    {
      heading: 'Jakie dane zbieramy',
      paragraphs: [
        'Nazwę firmy, numer telefonu, miasto lub obszar działania, adres e-mail oraz informacje o udzielonych zgodach.',
        'Przy wysyłaniu formularza zapisujemy też adres strony, z której wysłano zgłoszenie, parametry źródła ruchu (UTM) i datę wysłania.',
      ],
    },
    {
      heading: 'Cel i podstawa prawna',
      paragraphs: [
        'Przygotowanie bezpłatnej koncepcji strony i kontakt w odpowiedzi na zgłoszenie: art. 6 ust. 1 lit. b RODO [do potwierdzenia].',
        'Wysyłanie wiadomości o usługach: wyłącznie na podstawie dobrowolnej zgody, art. 6 ust. 1 lit. a RODO [do potwierdzenia].',
      ],
    },
    {
      heading: 'Jak długo przechowujemy dane',
      paragraphs: [
        'Zgłoszenia z formularza przechowujemy przez czas potrzebny do przygotowania koncepcji i kontaktu, nie dłużej niż 12 miesięcy.',
        'Dane z dobrowolnej zgody marketingowej przechowujemy do czasu jej wycofania.',
      ],
    },
    {
      heading: 'Twoje prawa',
      paragraphs: [
        'Masz prawo do dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia oraz do wniesienia sprzeciwu. Możesz też cofnąć zgodę w dowolnym momencie, bez wpływu na wcześniejsze przetwarzanie.',
        'Masz prawo wnieść skargę do Prezesa Urzędu Ochrony Danych Osobowych.',
      ],
    },
    {
      heading: 'Narzędzia i odbiorcy danych',
      paragraphs: [
        'Zgłoszenia z formularza są zapisywane w bazie danych, do której dostęp mają wyłącznie osoby prowadzące Rozwiń Firmę.',
      ],
    },
  ],
} as const;
