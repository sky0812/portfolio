'use client'

import { useState, useEffect } from 'react'
import { useLang } from '@/lib/useLang'
import { wpTranslations, WP_LANGS, WpLang } from '@/lib/wpTranslations'
import LangSwitcher from '@/components/LangSwitcher'
import ContactSection from '@/components/ContactSection'
import LinksSection from '@/components/LinksSection'
import CursorFX from '@/components/CursorFX'
import ChatWidget from '@/components/ChatWidget'

export default function WordPressPage() {
  const [lang, setLang] = useLang()
  const wpLang: WpLang = (WP_LANGS as string[]).includes(lang) ? (lang as WpLang) : 'pl'
  const t = wpTranslations[wpLang]
  const [typedRole, setTypedRole] = useState('')

  useEffect(() => {
    document.title = t.metaTitle
  }, [t.metaTitle])

  useEffect(() => {
    setTypedRole('')
    const role = t.heroRole
    let i = 0
    const interval = setInterval(() => {
      if (i < role.length) {
        setTypedRole(role.slice(0, i + 1))
        i++
      } else {
        clearInterval(interval)
      }
    }, 50)
    return () => clearInterval(interval)
  }, [t.heroRole])

  return (
    <main className="gradient-bg min-h-screen">
      <CursorFX />
      <div className="mx-auto max-w-2xl px-6 py-12">
        <nav className="flex items-center justify-end mb-16">
          <LangSwitcher lang={wpLang} onChange={setLang} allowed={WP_LANGS} />
        </nav>

        <section>
          <h1 className="text-4xl font-bold tracking-tight text-white">{t.heroName}</h1>
          <p className="mt-2 text-xl text-primary-400">
            {typedRole}
            <span className="typewriter-cursor" />
          </p>
          <p className="mt-4 text-dark-300 leading-relaxed">{t.heroTagline}</p>
          <p className="mt-2 font-mono text-sm text-dark-500">{t.heroStack}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="bg-primary-500 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-primary-600 transition"
            >
              {t.ctaWrite}
            </a>
            <a
              href="tel:+48577750803"
              className="px-5 py-2.5 rounded-lg font-medium border border-dark-700 text-dark-200 hover:border-dark-500 transition"
            >
              +48 577 750 803
            </a>
            <a
              href={t.cvFile}
              target="_blank"
              className="px-5 py-2.5 rounded-lg font-medium border border-dark-700 text-dark-200 hover:border-dark-500 transition"
            >
              {t.ctaCV}
            </a>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-sm font-medium uppercase tracking-wider text-dark-500">{t.servicesHeading}</h2>
          <ul className="mt-4 space-y-2">
            {t.services.map((s) => (
              <li key={s} className="flex items-start gap-3 text-dark-300">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary-500 shrink-0" />
                {s}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <h2 className="text-sm font-medium uppercase tracking-wider text-dark-500">{t.packagesHeading}</h2>
          <p className="mt-2 text-sm text-dark-400">{t.packagesIntro}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {t.packages.map((p) => (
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
          <p className="mt-4 text-sm text-dark-400">{t.packagesOutro}</p>
        </section>

        <section className="mt-16">
          <h2 className="text-sm font-medium uppercase tracking-wider text-dark-500">{t.casesHeading}</h2>
          <div className="mt-6 space-y-4">
            {t.cases.map((c) => (
              <article key={c.title} className="card p-5">
                <h3 className="font-medium text-white">{c.title}</h3>
                <p className="mt-2 text-sm text-dark-400 leading-relaxed">{c.text}</p>
                <p className="mt-3 font-mono text-xs text-dark-600">{c.stack}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-sm font-medium uppercase tracking-wider text-dark-500">{t.stepsHeading}</h2>
          <ol className="mt-4 space-y-2">
            {t.steps.map((s, i) => (
              <li key={s} className="flex items-start gap-3 text-dark-300">
                <span className="font-mono text-sm text-primary-400 shrink-0">{i + 1}.</span>
                {s}
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16">
          <h2 className="text-sm font-medium uppercase tracking-wider text-dark-500">{t.faqHeading}</h2>
          <div className="mt-4 space-y-5">
            {t.faq.map((f) => (
              <div key={f.q}>
                <h3 className="font-medium text-white">{f.q}</h3>
                <p className="mt-1 text-sm text-dark-400">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <ContactSection
          labels={{
            heading: t.contactHeading,
            desc: t.contactDesc,
            name: t.formName,
            email: t.formEmail,
            message: t.formMessage,
            send: t.formSend,
            sending: t.formSending,
            sent: t.formSent,
            error: t.formError,
            subject: t.emailSubject,
          }}
        />

        <LinksSection heading={t.linksHeading} copiedLabel={t.copiedLabel} />

        <footer className="mt-20 border-t border-dark-800 pt-8 text-sm text-dark-600">
          {t.footer}
        </footer>
      </div>

      <ChatWidget lang={wpLang} />
    </main>
  )
}
