import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Strony WordPress dla firm - Ilia Griniuk, Wrocław',
  description: 'Szybkie strony i sklepy na WordPressie, aktualizacje, przyspieszanie i stała opieka. 10 lat doświadczenia, faktura VAT.',
}

const services = [
  'Strony firmowe i landing page, które sam łatwo edytujesz',
  'Sklepy WooCommerce: płatności, dostawy, integracje',
  'Przyspieszanie stron: Google PageSpeed z czerwonego do 90+',
  'Aktualizacje, naprawa błędów, bezpieczeństwo, kopie zapasowe',
  'Stała opieka nad stroną w abonamencie',
  'Integracje: formularze, płatności online, newsletter, chatbot AI',
]

const packages = [
  {
    name: 'Aktualizacja strony',
    price: 'od 390 zł',
    note: 'jednorazowo',
    items: [
      'kopia zapasowa całej strony przed zmianami',
      'aktualizacja WordPressa, motywu i wtyczek',
      'sprawdzenie strony po aktualizacji',
      'krótki raport: co poprawione, co warto zrobić dalej',
    ],
  },
  {
    name: 'Przyspieszenie strony',
    price: 'od 1 490 zł',
    note: 'jednorazowo',
    items: [
      'pomiar Google PageSpeed przed i po',
      'optymalizacja zdjęć, skryptów, cache',
      'cel: 90+ i wyraźna poprawa na telefonie',
      'jeśli wynik się nie poprawi, nie płacisz',
    ],
  },
  {
    name: 'Opieka nad stroną',
    price: 'od 199 zł / mies.',
    note: 'abonament: 199 / 349 / 690 zł',
    items: [
      'aktualizacje i codzienne kopie zapasowe',
      'monitoring działania strony',
      'od 1 godziny zmian w miesiącu (pakiet 349 zł)',
      'pierwszeństwo przy awarii (pakiet 690 zł)',
    ],
  },
  {
    name: 'Landing page',
    price: 'od 1 900 zł',
    note: 'projekt',
    items: [
      'jedna strona pod kampanię lub usługę',
      'wersja na telefon, formularz kontaktowy',
      'szybkość 90+ i podstawy SEO',
      'termin ok. 1-2 tygodnie',
    ],
  },
  {
    name: 'Strona firmowa',
    price: 'od 3 900 zł',
    note: 'projekt',
    items: [
      'do 8 podstron, kolejna podstrona +300 zł',
      'edycja treści bez programisty',
      'podstawy SEO, szybkość 90+, dostępność WCAG',
      'formularz kontaktowy, polityka prywatności',
    ],
  },
  {
    name: 'Sklep WooCommerce',
    price: 'od 5 900 zł',
    note: 'projekt',
    items: [
      'do 50 produktów na start',
      'płatności Przelewy24, BLIK, wysyłka InPost',
      'szkolenie z obsługi sklepu',
      'miesiąc opieki po wdrożeniu w cenie',
    ],
  },
]

const cases = [
  {
    title: 'Przebudowa stron WordPress dla firm z USA',
    text: 'Stare strony z czerwonymi wynikami Google PageSpeed przebudowane do 90+ w wydajności, SEO i dostępności (WCAG).',
    stack: 'WordPress · ACF · Gutenberg · WCAG',
  },
  {
    title: 'System bloków do budowy podstron',
    text: 'Klient sam składa nowe podstrony z gotowych bloków. Przygotowanie podstrony trwa ok. 80% krócej niż wcześniej.',
    stack: 'WordPress · Gutenberg · ACF',
  },
  {
    title: 'Sklepy WooCommerce',
    text: 'Sklepy z płatnościami online i własnymi integracjami, od projektu do wdrożenia.',
    stack: 'WooCommerce · Stripe · PHP',
  },
  {
    title: 'Ponad 50 stron WordPress od A do Z',
    text: 'W latach 2016-2021 jako freelancer: własne motywy i wtyczki, ponad 50 bloków Gutenberga, strony dla klientów z różnych krajów.',
    stack: 'WordPress · PHP · MySQL · JavaScript',
  },
]

const steps = [
  'Krótka rozmowa lub wiadomość: co potrzebujesz i do kiedy',
  'Wycena z zakresem i terminem, bez ukrytych dopłat',
  'Realizacja, pokazuję postępy na bieżąco',
  'Wdrożenie i krótkie szkolenie z edycji strony',
  'Opieka po wdrożeniu, jeśli chcesz',
]

const faq = [
  {
    q: 'Czy wystawiasz fakturę?',
    a: 'Tak, fakturę VAT. Ceny podaję netto.',
  },
  {
    q: 'Czy będę mógł sam zmieniać treści?',
    a: 'Tak. Robię strony tak, żeby teksty, zdjęcia, aktualności i podstrony zmieniać bez programisty.',
  },
  {
    q: 'Co z hostingiem i domeną?',
    a: 'Mogę pracować na Twoim hostingu albo pomóc wybrać nowy. Koszt hostingu i domeny jest po Twojej stronie.',
  },
  {
    q: 'Pracujesz tylko we Wrocławiu?',
    a: 'Jestem z Wrocławia, ale większość pracy robię zdalnie, dla klientów z całej Polski i z zagranicy.',
  },
]

export default function WordPressPage() {
  return (
    <main className="gradient-bg min-h-screen">
      <div className="mx-auto max-w-2xl px-6 py-12">
        <nav className="flex items-center justify-between mb-16 text-sm">
          <span className="text-dark-500">Wrocław · zdalnie</span>
          <Link href="/" className="link-hover text-dark-300 hover:text-white transition">
            English portfolio
          </Link>
        </nav>

        <section>
          <h1 className="text-4xl font-bold tracking-tight text-white">Ilia Griniuk</h1>
          <p className="mt-2 text-xl text-primary-400">Strony WordPress dla firm</p>
          <p className="mt-4 text-dark-300 leading-relaxed">
            Szybkie strony i sklepy na WordPressie, które łatwo edytujesz sam. Ponad 10 lat doświadczenia, ponad 50 zrealizowanych stron, ostatnie lata dla firm z USA.
          </p>
          <p className="mt-2 font-mono text-sm text-dark-500">WordPress · WooCommerce · PageSpeed 90+ · faktura VAT</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="mailto:iliagriniuk@gmail.com?subject=Strona%20WordPress" className="bg-primary-500 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-primary-600 transition">
              Napisz do mnie
            </a>
            <a href="tel:+48577750803" className="px-5 py-2.5 rounded-lg font-medium border border-dark-700 text-dark-200 hover:border-dark-500 transition">
              +48 577 750 803
            </a>
            <a href="/cv/ilia-griniuk-wordpress-cv.pdf" target="_blank" className="px-5 py-2.5 rounded-lg font-medium border border-dark-700 text-dark-200 hover:border-dark-500 transition">
              Pobierz CV (PDF)
            </a>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-sm font-medium uppercase tracking-wider text-dark-500">Co robię</h2>
          <ul className="mt-4 space-y-2">
            {services.map((s) => (
              <li key={s} className="flex items-start gap-3 text-dark-300">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary-500 shrink-0" />
                {s}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <h2 className="text-sm font-medium uppercase tracking-wider text-dark-500">Pakiety i ceny</h2>
          <p className="mt-2 text-sm text-dark-400">Ceny netto, doliczam 23% VAT. Hosting, domena i płatne wtyczki są po stronie klienta. Dokładną wycenę dostajesz po krótkiej rozmowie.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {packages.map((p) => (
              <article key={p.name} className="card p-5">
                <h3 className="font-medium text-white">{p.name}</h3>
                <p className="mt-2 text-2xl font-bold text-primary-400">{p.price}</p>
                <p className="text-xs text-dark-500">{p.note}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-dark-300">
                  {p.items.map((i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 rounded-full bg-dark-500 shrink-0" />
                      {i}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-4 text-sm text-dark-400">Drobne prace poza pakietami: 150 zł netto za godzinę, zawsze z wyceną przed rozpoczęciem. Robię też migracje, automatyczne odpowiedzi na Messengerze i Instagramie oraz widoczność firmy w wyszukiwarkach AI.</p>
        </section>

        <section className="mt-16">
          <h2 className="text-sm font-medium uppercase tracking-wider text-dark-500">Realizacje</h2>
          <div className="mt-6 space-y-4">
            {cases.map((c) => (
              <article key={c.title} className="card p-5">
                <h3 className="font-medium text-white">{c.title}</h3>
                <p className="mt-2 text-sm text-dark-400 leading-relaxed">{c.text}</p>
                <p className="mt-3 font-mono text-xs text-dark-600">{c.stack}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-sm font-medium uppercase tracking-wider text-dark-500">Jak pracuję</h2>
          <ol className="mt-4 space-y-2">
            {steps.map((s, i) => (
              <li key={s} className="flex items-start gap-3 text-dark-300">
                <span className="font-mono text-sm text-primary-400 shrink-0">{i + 1}.</span>
                {s}
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16">
          <h2 className="text-sm font-medium uppercase tracking-wider text-dark-500">Pytania</h2>
          <div className="mt-4 space-y-5">
            {faq.map((f) => (
              <div key={f.q}>
                <h3 className="font-medium text-white">{f.q}</h3>
                <p className="mt-1 text-sm text-dark-400">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-sm font-medium uppercase tracking-wider text-dark-500">Kontakt</h2>
          <p className="mt-2 text-dark-300">Napisz w 2-3 zdaniach, co potrzebujesz. Odpowiadam z wyceną zwykle w ciągu jednego dnia roboczego.</p>
          <div className="mt-4 flex flex-wrap gap-6 text-sm">
            <a href="mailto:iliagriniuk@gmail.com?subject=Strona%20WordPress" className="link-hover text-dark-300 hover:text-white transition">iliagriniuk@gmail.com</a>
            <a href="tel:+48577750803" className="link-hover text-dark-300 hover:text-white transition">+48 577 750 803</a>
            <a href="https://linkedin.com/in/iliagriniuk" target="_blank" rel="noopener noreferrer" className="link-hover text-dark-300 hover:text-white transition">LinkedIn</a>
          </div>
        </section>

        <footer className="mt-20 border-t border-dark-800 pt-8 text-sm text-dark-600">
          Ilia Griniuk · Wrocław · faktura VAT
        </footer>
      </div>
    </main>
  )
}
