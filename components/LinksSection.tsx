'use client'

import { useState } from 'react'

export default function LinksSection({ heading, copiedLabel }: { heading: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    await navigator.clipboard.writeText('iliagriniuk@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="mt-16">
      <h2 className="text-sm font-medium uppercase tracking-wider text-dark-500">{heading}</h2>
      <div className="mt-4 flex flex-wrap gap-6 text-sm">
        <a href="tel:+48577750803" className="link-hover text-dark-300 hover:text-white transition">
          +48 577 750 803
        </a>
        <button onClick={copyEmail} className="link-hover text-dark-300 hover:text-white transition">
          {copied ? copiedLabel : 'iliagriniuk@gmail.com'}
        </button>
        <a
          href="https://linkedin.com/in/iliagriniuk"
          target="_blank"
          rel="noopener noreferrer"
          className="link-hover text-dark-300 hover:text-white transition"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/sky0812"
          target="_blank"
          rel="noopener noreferrer"
          className="link-hover text-dark-300 hover:text-white transition"
        >
          GitHub
        </a>
      </div>
    </section>
  )
}
