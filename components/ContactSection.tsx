'use client'

import { useState, useRef } from 'react'
import HCaptcha from '@hcaptcha/react-hcaptcha'
import ThankYouModal from './ThankYouModal'

type Labels = {
  heading: string
  desc: string
  name: string
  email: string
  message: string
  send: string
  sending: string
  sent: string
  error: string
  subject?: string
}

export default function ContactSection({ labels }: { labels: Labels }) {
  const [captchaToken, setCaptchaToken] = useState('')
  const captchaRef = useRef<HCaptcha>(null)
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [showModal, setShowModal] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setFormState('sending')
    const form = e.currentTarget
    const formData = new FormData(form)
    formData.append('access_key', process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '')
    if (labels.subject) formData.append('subject', labels.subject)
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const data = await res.json()
      if (data.success) {
        setFormState('sent')
        form.reset()
        setCaptchaToken('')
        captchaRef.current?.resetCaptcha()
        setShowModal(true)
      } else {
        setFormState('error')
      }
    } catch {
      setFormState('error')
    }
  }

  return (
    <section id="contact" className="mt-16 scroll-mt-8">
      <h2 className="text-sm font-medium uppercase tracking-wider text-dark-500">{labels.heading}</h2>
      <p className="mt-2 text-dark-400 text-sm">{labels.desc}</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input type="text" name="name" placeholder={labels.name} required className="w-full" />
        <input type="email" name="email" placeholder={labels.email} required className="w-full" />
        <textarea name="message" placeholder={labels.message} rows={4} required className="w-full resize-none" />
        <HCaptcha
          ref={captchaRef}
          sitekey="50b2fe65-b00b-4b9e-ad62-3ba471098be2"
          reCaptchaCompat={false}
          onVerify={(token) => setCaptchaToken(token)}
        />
        <button
          type="submit"
          disabled={formState === 'sending' || formState === 'sent' || !captchaToken}
          className="w-full bg-primary-500 text-white py-3 rounded-lg font-medium hover:bg-primary-600 transition disabled:opacity-50"
        >
          {formState === 'sending' ? labels.sending : formState === 'sent' ? labels.sent : labels.send}
        </button>
        {formState === 'error' && <p className="text-red-400 text-sm text-center">{labels.error}</p>}
      </form>

      <ThankYouModal open={showModal} onClose={() => setShowModal(false)} />
    </section>
  )
}
