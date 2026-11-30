'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import { Lang, langNames } from '@/lib/translations'

export default function LangSwitcher({ lang, onChange, allowed }: { lang: Lang; onChange: (l: Lang) => void; allowed?: Lang[] }) {
  const langs = allowed ?? (Object.keys(langNames) as Lang[])
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-dark-900 border border-dark-700 hover:border-dark-600 transition text-sm"
      >
        <Image src={`/flags/${lang}.svg`} alt="" width={24} height={16} className="rounded-sm" />
        <span className="text-dark-300">{langNames[lang]}</span>
        <svg
          className={`w-4 h-4 text-dark-500 transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-44 bg-dark-900 border border-dark-700 rounded-xl shadow-xl overflow-hidden z-50 animate-in">
          {langs.map((l) => (
            <button
              key={l}
              onClick={() => { onChange(l); setOpen(false) }}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition ${
                lang === l ? 'bg-primary-500/20 text-primary-400' : 'text-dark-300 hover:bg-dark-800'
              }`}
            >
              <Image src={`/flags/${l}.svg`} alt="" width={24} height={16} className="rounded-sm" />
              {langNames[l]}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
