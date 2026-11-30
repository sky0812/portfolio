'use client'

import { useState, useEffect } from 'react'
import { Lang, langNames } from './translations'

const SUPPORTED: Lang[] = Object.keys(langNames) as Lang[]
const KEY = 'lang'

function isLang(x: string | null): x is Lang {
  return !!x && (SUPPORTED as string[]).includes(x)
}

export function useLang(): [Lang, (l: Lang) => void] {
  const [lang, setLangState] = useState<Lang>('en')

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const q = params.get('lang')
    if (isLang(q)) {
      setLangState(q)
      try { localStorage.setItem(KEY, q) } catch {}
      params.delete('lang')
      const qs = params.toString()
      const clean = window.location.pathname + (qs ? '?' + qs : '') + window.location.hash
      window.history.replaceState(null, '', clean)
      return
    }
    try {
      const stored = localStorage.getItem(KEY)
      if (isLang(stored)) setLangState(stored)
    } catch {}
  }, [])

  const setLang = (l: Lang) => {
    setLangState(l)
    try { localStorage.setItem(KEY, l) } catch {}
  }

  return [lang, setLang]
}
