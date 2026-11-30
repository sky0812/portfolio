import { Lang } from './translations'

export type WpLang = Extract<Lang, 'en' | 'pl'>

export type WpContent = {
  metaTitle: string
  metaDescription: string
  heroName: string
  heroRole: string
  heroTagline: string
  heroStack: string
  ctaWrite: string
  ctaCV: string
  cvFile: string
  emailSubject: string
  servicesHeading: string
  services: string[]
  packagesHeading: string
  packagesIntro: string
  packagesOutro: string
  packages: Array<{ name: string; price: string; note: string; items: string[] }>
  casesHeading: string
  cases: Array<{ title: string; text: string; stack: string }>
  stepsHeading: string
  steps: string[]
  faqHeading: string
  faq: Array<{ q: string; a: string }>
  contactHeading: string
  contactDesc: string
  linksHeading: string
  footer: string
  navLocation: string
  copiedLabel: string
  formName: string
  formEmail: string
  formMessage: string
  formSend: string
  formSending: string
  formSent: string
  formError: string
}

export const wpTranslations: Record<WpLang, WpContent> = {
  pl: {
    metaTitle: 'Strony WordPress i sklepy WooCommerce - Ilja Griniuk, Wrocław',
    metaDescription: '10 lat w WordPressie, ponad 50 wdrożeń, strony i sklepy WooCommerce dla firm z Polski i USA. PageSpeed 90+, faktura VAT, odpowiedź w 24h.',
    heroName: 'Ilja Griniuk',
    heroRole: 'Strony WordPress i sklepy WooCommerce',
    heroTagline: '10 lat w WordPressie, ponad 50 wdrożeń, ostatnie 5 lat na stałe w zespole amerykańskiej agencji. Robię strony, które ładują się szybko, same się aktualizują i dają się edytować bez programisty. Sklep WooCommerce robię tak, żeby Ty go obsługiwał, nie ja.',
    heroStack: 'WordPress · WooCommerce · PageSpeed 90+ · faktura VAT · odpowiedź w 24h',
    ctaWrite: 'Napisz do mnie',
    ctaCV: 'Pobierz CV (PDF)',
    cvFile: '/cv/ilia-griniuk-wordpress-cv.pdf',
    emailSubject: 'Strona WordPress',
    servicesHeading: 'Co robię',
    services: [
      'Sklepy WooCommerce, które sam obsługujesz: Przelewy24, BLIK, InPost, własne integracje',
      'Strony firmowe i landing page, które Twój zespół edytuje bez programisty',
      'PageSpeed z czerwonego do 90+: mierzę przed, mierzę po, gwarancja wyniku',
      'Stała opieka: aktualizacje, codzienne kopie, monitoring, godziny zmian w abonamencie',
      'Migracje i zmiana hostingu bez utraty SEO: test na klonie, publikacja bez przestoju',
      'Integracje AI: chatboty, automatyczne odpowiedzi, widoczność firmy w ChatGPT i Perplexity',
    ],
    packagesHeading: 'Pakiety i ceny',
    packagesIntro: 'Ceny netto, doliczam 23% VAT. Hosting, domena i płatne wtyczki po stronie klienta. Dokładną wycenę dostajesz po krótkiej rozmowie, bez ukrytych dopłat.',
    packagesOutro: 'Drobne prace poza pakietami: 150 zł netto za godzinę, zawsze z wyceną przed rozpoczęciem. Robię też migracje, automatyczne odpowiedzi na Messengerze i Instagramie oraz widoczność firmy w wyszukiwarkach AI.',
    packages: [
      {
        name: 'Aktualizacja strony',
        price: 'od 390 zł',
        note: 'jednorazowo',
        items: [
          'pełna kopia zapasowa przed zmianami',
          'aktualizacja WordPressa, motywu i wtyczek',
          'test strony po aktualizacji (zamówienie, formularz, logowanie)',
          'krótki raport: co poprawione, co warto zrobić dalej',
        ],
      },
      {
        name: 'Przyspieszenie strony',
        price: 'od 1 490 zł',
        note: 'jednorazowo',
        items: [
          'pomiar Google PageSpeed przed i po, zapis w raporcie',
          'optymalizacja zdjęć, skryptów, cache, krytycznego CSS',
          'cel: 90+ i wyraźna poprawa na telefonie',
          'nie osiągnę 90+, zwracam pełną kwotę',
        ],
      },
      {
        name: 'Opieka nad stroną',
        price: 'od 199 zł / mies.',
        note: 'abonament: 199 / 349 / 690 zł',
        items: [
          'aktualizacje WordPressa, motywu i wtyczek + codzienne kopie',
          'monitoring działania 24/7, ostrzeżenie zanim zobaczy klient',
          'od 1 godziny zmian w miesiącu (pakiet 349 zł)',
          'pierwszeństwo przy awarii, reakcja w 2h (pakiet 690 zł)',
        ],
      },
      {
        name: 'Landing page',
        price: 'od 1 900 zł',
        note: 'projekt',
        items: [
          'jedna strona pod kampanię, usługę lub produkt',
          'wersja na telefon, formularz, podstawy SEO',
          'szybkość 90+ od pierwszego dnia',
          'termin 1-2 tygodnie od briefu',
        ],
      },
      {
        name: 'Strona firmowa',
        price: 'od 3 900 zł',
        note: 'projekt',
        items: [
          'do 8 podstron, każda kolejna +300 zł',
          'edycja treści bez programisty (bloki Gutenberga + ACF)',
          'podstawy SEO, PageSpeed 90+, dostępność WCAG',
          'formularz kontaktowy, polityka prywatności, mapa witryny',
        ],
      },
      {
        name: 'Sklep WooCommerce',
        price: 'od 5 900 zł',
        note: 'projekt',
        items: [
          'do 50 produktów na start, integracja Przelewy24 / BLIK',
          'wysyłka InPost (paczkomat + kurier), faktury, kupony',
          'szkolenie z obsługi sklepu: 2h online z nagraniem',
          'miesiąc opieki po wdrożeniu w cenie',
        ],
      },
    ],
    casesHeading: 'Realizacje',
    cases: [
      {
        title: 'Przebudowa stron dla firm z USA',
        text: 'Stare strony WordPress z czerwonym Lighthouse przebudowane do 90+ w wydajności, SEO i dostępności. Na nowych wdrożeniach normą jest 95+ od pierwszego dnia.',
        stack: 'WordPress · ACF · Gutenberg · WCAG',
      },
      {
        title: 'System bloków: 80% mniej czasu na nową podstronę',
        text: 'Biblioteka bloków Gutenberga, z których nietechniczny zespół klienta sam składa strony. Przygotowanie nowej podstrony trwa ok. 80% krócej, bez udziału programisty.',
        stack: 'WordPress · Gutenberg · ACF',
      },
      {
        title: 'Sklepy WooCommerce z płatnościami i integracjami',
        text: 'Sklepy z Przelewy24, BLIK i InPost, własne integracje API. Od projektu i briefu do wdrożenia i szkolenia. Miesiąc opieki po wdrożeniu w cenie.',
        stack: 'WooCommerce · Przelewy24 · InPost',
      },
      {
        title: 'Ponad 50 stron WordPress (2016-2021)',
        text: 'Freelance: własne motywy i wtyczki, ponad 50 bloków Gutenberga, klienci z Polski, USA i Europy. Każdy projekt od pierwszej rozmowy do publikacji.',
        stack: 'WordPress · PHP · MySQL · JavaScript',
      },
    ],
    stepsHeading: 'Jak pracuję',
    steps: [
      'Krótka rozmowa lub wiadomość: co potrzebujesz, do kiedy, jaki budżet',
      'Wycena z dokładnym zakresem i terminem, bez ukrytych dopłat',
      'Realizacja, pokazuję postępy na bieżąco, Ty komentujesz i akceptujesz',
      'Wdrożenie na żywej stronie i krótkie szkolenie z edycji',
      'Opieka po wdrożeniu w abonamencie, jeśli chcesz',
    ],
    faqHeading: 'Pytania',
    faq: [
      {
        q: 'Czy wystawiasz fakturę VAT?',
        a: 'Tak, fakturę VAT, podatnik czynny. Ceny podaję netto, doliczam 23% VAT.',
      },
      {
        q: 'Czy sam będę edytować stronę po wdrożeniu?',
        a: 'Tak. Robię strony tak, żeby teksty, zdjęcia, aktualności, produkty i podstrony zmieniać bez programisty. Przy sklepie dostajesz 2h szkolenia online z nagraniem.',
      },
      {
        q: 'Co z hostingiem i domeną?',
        a: 'Pracuję na Twoim hostingu, albo pomogę wybrać i skonfigurować nowy. Koszt hostingu i domeny jest po Twojej stronie, zawsze zostaje na Twoim koncie.',
      },
      {
        q: 'Pracujesz tylko we Wrocławiu?',
        a: 'Jestem z Wrocławia, większość pracy robię zdalnie dla klientów z całej Polski i z zagranicy. We Wrocławiu spotykam się chętnie, przy większych projektach na start.',
      },
    ],
    contactHeading: 'Kontakt',
    contactDesc: 'Napisz w 2-3 zdaniach, co potrzebujesz. Odpowiadam z wyceną zwykle w ciągu jednego dnia roboczego.',
    linksHeading: 'Linki',
    footer: 'Ilja Griniuk · Wrocław · faktura VAT',
    navLocation: 'Wrocław · zdalnie',
    copiedLabel: 'skopiowane',
    formName: 'Twoje imię',
    formEmail: 'Twój email',
    formMessage: 'Krótko: co potrzebujesz i do kiedy',
    formSend: 'Wyślij',
    formSending: 'Wysyłam...',
    formSent: 'Wysłane, dzięki',
    formError: 'Coś poszło nie tak, spróbuj ponownie',
  },

  en: {
    metaTitle: 'WordPress sites and WooCommerce stores - Ilia Griniuk, Wrocław',
    metaDescription: '10 years in WordPress, 50+ sites shipped, last 5 years with a US agency. Fast, editable WordPress sites and WooCommerce stores. PageSpeed 90+, VAT invoice.',
    heroName: 'Ilia Griniuk',
    heroRole: 'WordPress sites and WooCommerce stores',
    heroTagline: '10 years in WordPress, 50+ sites shipped, last 5 years embedded with a US agency team. I build sites that load fast, update themselves, and let your team edit content without a developer. A WooCommerce store built so you run it, not me.',
    heroStack: 'WordPress · WooCommerce · PageSpeed 90+ · VAT invoice · 24h reply',
    ctaWrite: 'Write to me',
    ctaCV: 'Download CV (PDF)',
    cvFile: '/cv/ilia-griniuk-wordpress-cv.pdf',
    emailSubject: 'WordPress site',
    servicesHeading: 'What I do',
    services: [
      'WooCommerce stores you actually run: payments, shipping, custom integrations',
      'Company sites and landing pages your team edits without a developer',
      'PageSpeed from red to 90+ - measured before, measured after, guaranteed',
      'Ongoing care: updates, daily backups, monitoring, bundled hours of changes',
      'Migrations and host moves without losing SEO: tested on a clone, zero downtime',
      'AI integrations: chatbots, auto-replies, visibility in ChatGPT and Perplexity answers',
    ],
    packagesHeading: 'Packages and prices',
    packagesIntro: 'Prices net, 23% VAT added. Hosting, domain and paid plugins are on your side. You get an exact quote after a short call, no hidden fees.',
    packagesOutro: 'Smaller jobs outside packages: 150 PLN net per hour, always quoted before starting. I also do migrations, auto-replies on Messenger and Instagram, and business visibility in AI search.',
    packages: [
      {
        name: 'Site update',
        price: 'from 390 PLN',
        note: 'one-off',
        items: [
          'full backup before any changes',
          'WordPress, theme and plugins updated',
          'post-update testing (checkout, contact form, login)',
          'short report: what was fixed, what is worth doing next',
        ],
      },
      {
        name: 'Speed up',
        price: 'from 1 490 PLN',
        note: 'one-off',
        items: [
          'Google PageSpeed measured before and after, logged in report',
          'image optimization, scripts, cache, critical CSS',
          'target: 90+ and a clear improvement on mobile',
          'if 90+ is not reached, full refund',
        ],
      },
      {
        name: 'Site care',
        price: 'from 199 PLN / mo',
        note: 'retainer: 199 / 349 / 690 PLN',
        items: [
          'WordPress, theme and plugin updates + daily backups',
          '24/7 uptime monitoring, alert before clients notice',
          'from 1 hour of changes per month (349 PLN tier)',
          'priority on incidents, 2h response (690 PLN tier)',
        ],
      },
      {
        name: 'Landing page',
        price: 'from 1 900 PLN',
        note: 'project',
        items: [
          'single page for a campaign, service or product',
          'mobile layout, contact form, SEO basics',
          'PageSpeed 90+ from day one',
          'delivery in 1-2 weeks from brief',
        ],
      },
      {
        name: 'Company site',
        price: 'from 3 900 PLN',
        note: 'project',
        items: [
          'up to 8 pages, each extra +300 PLN',
          'content editing without a developer (Gutenberg + ACF)',
          'SEO basics, PageSpeed 90+, WCAG accessibility',
          'contact form, privacy policy, sitemap',
        ],
      },
      {
        name: 'WooCommerce store',
        price: 'from 5 900 PLN',
        note: 'project',
        items: [
          'up to 50 products at launch, Przelewy24 / BLIK / Stripe',
          'shipping (InPost, couriers), invoices, coupons',
          'training: 2h online session with recording',
          'first month of care included',
        ],
      },
    ],
    casesHeading: 'Selected work',
    cases: [
      {
        title: 'Rebuilt US client sites to 90+ Lighthouse',
        text: 'Old WordPress sites with red Lighthouse scores rebuilt to 90+ in performance, SEO and accessibility. New builds routinely hit 95+ from day one.',
        stack: 'WordPress · ACF · Gutenberg · WCAG',
      },
      {
        title: 'Block system: 80% faster new pages',
        text: 'Gutenberg block library that the client’s non-technical team uses to assemble pages. Building a new page takes about 80% less time, no developer required.',
        stack: 'WordPress · Gutenberg · ACF',
      },
      {
        title: 'WooCommerce stores with real integrations',
        text: 'Stores with Stripe, Przelewy24, BLIK, InPost shipping and custom API work. From brief and design to launch and training. First month of care included.',
        stack: 'WooCommerce · Stripe · InPost',
      },
      {
        title: '50+ WordPress sites (2016-2021)',
        text: 'Freelance: custom themes and plugins, 50+ custom Gutenberg blocks, clients across Poland, the US and Europe. Every project owned from first call to launch.',
        stack: 'WordPress · PHP · MySQL · JavaScript',
      },
    ],
    stepsHeading: 'How I work',
    steps: [
      'Short call or message: what you need, when, what the budget is',
      'Quote with exact scope and timeline, no hidden fees',
      'Build, with progress shared as we go so you can steer',
      'Launch on the live site and a short training on editing',
      'Optional ongoing care retainer after launch',
    ],
    faqHeading: 'FAQ',
    faq: [
      {
        q: 'Do you issue a VAT invoice?',
        a: 'Yes, Polish VAT invoice, active taxpayer. Prices are net, 23% VAT added.',
      },
      {
        q: 'Can I edit the site myself after launch?',
        a: 'Yes. Sites are built so that text, images, news, products and pages change without a developer. For stores you also get a 2h online training with recording.',
      },
      {
        q: 'What about hosting and domain?',
        a: 'I work on your hosting, or help you choose and set up a new one. Hosting and domain costs stay on your side and in your account.',
      },
      {
        q: 'Do you only work in Wrocław?',
        a: 'I am based in Wrocław but most work is remote, with clients across Poland and internationally. Happy to meet in Wrocław for a kickoff on larger projects.',
      },
    ],
    contactHeading: 'Contact',
    contactDesc: 'Write 2-3 sentences about what you need. I usually reply with a quote within one business day.',
    linksHeading: 'Links',
    footer: 'Ilia Griniuk · Wrocław · VAT invoice',
    navLocation: 'Wrocław · remote',
    copiedLabel: 'copied',
    formName: 'Your name',
    formEmail: 'Your email',
    formMessage: 'Short: what you need and by when',
    formSend: 'Send',
    formSending: 'Sending...',
    formSent: 'Sent, thanks',
    formError: 'Something went wrong, please try again',
  },
}

export const WP_LANGS: WpLang[] = ['pl', 'en']
