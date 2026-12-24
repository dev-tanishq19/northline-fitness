import { useState } from 'react'
import { Send, Mail, Phone, MapPin, CheckCircle2, AlertCircle } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { SITE, MEMBERSHIPS } from '../data/content'

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  membership: '',
  message: '',
}

const VALIDATORS = {
  name: (v) => (v.trim().length >= 2 ? '' : 'Please enter your full name (at least 2 characters).'),
  email: (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Please enter a valid email address.',
  phone: (v) =>
    v.trim() === '' || /^[\d+\-()\s]{7,}$/.test(v)
      ? ''
      : 'Please enter a valid phone number (or leave it blank).',
  message: (v) => (v.trim().length >= 10 ? '' : 'Please tell us a little more (at least 10 characters).'),
}

/**
 * Contact — frontend enquiry form with client-side validation.
 * Submissions are simulated on the frontend only; nothing is stored or
 * sent anywhere until a backend is connected. This is clearly explained
 * to the user both in the UI and on submission.
 */
export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success
  const [attempted, setAttempted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    // Live validation once the user has attempted a submit.
    if (attempted) {
      setErrors((prev) => ({ ...prev, [name]: VALIDATORS[name]?.(value) || '' }))
    }
  }

  const validate = () => {
    const next = {}
    Object.keys(VALIDATORS).forEach((field) => {
      next[field] = VALIDATORS[field](form[field])
    })
    setErrors(next)
    return Object.values(next).every((msg) => msg === '')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setAttempted(true)
    if (!validate()) {
      setStatus('idle')
      return
    }
    setStatus('submitting')
    // Simulate an async submission to demonstrate loading state.
    setTimeout(() => {
      setStatus('success')
    }, 900)
  }

  const handleReset = () => {
    setForm(INITIAL_FORM)
    setErrors({})
    setStatus('idle')
    setAttempted(false)
  }

  const inputCls = (field) =>
    `w-full bg-ink border px-4 py-3 text-sm text-white placeholder:text-fog outline-none transition-colors duration-200 focus:border-lime ${
      errors[field] ? 'border-red-500/70' : 'border-line'
    }`

  const contactItems = [
    { icon: Mail, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: Phone, label: 'Phone', value: SITE.phone, href: `tel:${SITE.phone.replace(/[^+\d]/g, '')}` },
    { icon: MapPin, label: 'Studio', value: SITE.address },
  ]

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-ink scroll-mt-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left column — contact info */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Get in Touch"
              title={
                <>
                  Start the <span className="text-lime">conversation.</span>
                </>
              }
              sub="Tell us where you are and where you want to be. We'll take it from there — a coach will get back to you within one working day."
            />

            <div className="mt-10 space-y-4">
              {contactItems.map((item, i) => (
                <Reveal key={item.label} delay={i * 80}>
                  <div className="flex items-start gap-4 border border-line bg-charcoal p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-lime/10 text-lime">
                      <item.icon size={20} />
                    </span>
                    <div>
                      <div className="font-condensed uppercase tracking-[0.15em] text-fog text-[11px]">
                        {item.label}
                      </div>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-white hover:text-lime transition-colors text-sm mt-1 block"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <div className="text-white text-sm mt-1">{item.value}</div>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}

              {/* Hours */}
              <Reveal delay={260}>
                <div className="border border-line bg-charcoal p-5">
                  <div className="font-condensed uppercase tracking-[0.15em] text-fog text-[11px] mb-3">
                    Studio Hours
                  </div>
                  <ul className="space-y-2">
                    {SITE.hours.map((h) => (
                      <li key={h.day} className="flex items-center justify-between text-sm">
                        <span className="text-white/70">{h.day}</span>
                        <span className="font-condensed text-white">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right column — enquiry form */}
          <div className="lg:col-span-7">
            <Reveal delay={100}>
              <div className="border border-line bg-charcoal p-8 sm:p-10">
                {status === 'success' ? (
                  <div className="flex min-h-[420px] flex-col items-center justify-center text-center" role="status">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-lime/15 text-lime">
                      <CheckCircle2 size={32} />
                    </span>
                    <h3 className="font-display uppercase text-3xl mt-6 tracking-tight">
                      Enquiry received.
                    </h3>
                    <p className="text-mist max-w-md mt-3 leading-relaxed text-sm">
                      Thanks {form.name.split(' ')[0] || 'there'} — this is a concept demo, so nothing
                      was actually sent. In production this form would POST to a backend and we'd
                      reply within one working day.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-8 border border-white/25 text-white font-condensed uppercase tracking-[0.15em] text-sm font-semibold px-6 py-3 hover:border-lime hover:text-lime transition-colors"
                    >
                      Send another enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <div className="flex items-start gap-2">
                      <h3 className="font-display uppercase text-2xl tracking-tight">Send an enquiry</h3>
                    </div>
                    <p className="text-fog text-xs mt-2 mb-8 leading-relaxed">
                      This form is frontend-only and requires backend integration. Submissions are
                      validated and simulated here — nothing is stored or emailed.
                    </p>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="name" className="block font-condensed uppercase tracking-[0.12em] text-xs text-mist mb-2">
                          Full name *
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Alex Morgan"
                          className={inputCls('name')}
                          aria-invalid={!!errors.name}
                          aria-describedby={errors.name ? 'name-error' : undefined}
                        />
                        {errors.name && (
                          <p id="name-error" className="mt-1.5 flex items-center gap-1.5 text-red-400 text-xs">
                            <AlertCircle size={13} /> {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="email" className="block font-condensed uppercase tracking-[0.12em] text-xs text-mist mb-2">
                          Email address *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="alex@example.com"
                          className={inputCls('email')}
                          aria-invalid={!!errors.email}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                        />
                        {errors.email && (
                          <p id="email-error" className="mt-1.5 flex items-center gap-1.5 text-red-400 text-xs">
                            <AlertCircle size={13} /> {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="phone" className="block font-condensed uppercase tracking-[0.12em] text-xs text-mist mb-2">
                          Phone <span className="text-fog normal-case">(optional)</span>
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+1 (212) 555-0123"
                          className={inputCls('phone')}
                          aria-invalid={!!errors.phone}
                          aria-describedby={errors.phone ? 'phone-error' : undefined}
                        />
                        {errors.phone && (
                          <p id="phone-error" className="mt-1.5 flex items-center gap-1.5 text-red-400 text-xs">
                            <AlertCircle size={13} /> {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="membership-interest" className="block font-condensed uppercase tracking-[0.12em] text-xs text-mist mb-2">
                          Membership of interest
                        </label>
                        <select
                          id="membership-interest"
                          name="membership"
                          value={form.membership}
                          onChange={handleChange}
                          className={inputCls('membership')}
                        >
                          <option value="">Not sure yet</option>
                          {MEMBERSHIPS.map((m) => (
                            <option key={m.id} value={m.name}>
                              {m.name} — ${m.price}/mo
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="mt-5">
                      <label htmlFor="message" className="block font-condensed uppercase tracking-[0.12em] text-xs text-mist mb-2">
                        Your goals / message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="I'm looking to get stronger and would love a coach-led programme..."
                        className={`${inputCls('message')} resize-none`}
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                      />
                      {errors.message && (
                        <p id="message-error" className="mt-1.5 flex items-center gap-1.5 text-red-400 text-xs">
                          <AlertCircle size={13} /> {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="mt-8 inline-flex w-full items-center justify-center gap-2 bg-lime text-ink font-condensed uppercase tracking-[0.15em] text-sm font-semibold px-8 py-4 transition-all duration-200 hover:bg-lime-soft hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                    >
                      {status === 'submitting' ? 'Sending...' : 'Send enquiry'}
                      <Send size={16} className={status === 'submitting' ? 'animate-pulse' : ''} />
                    </button>

                    <p className="text-fog text-xs mt-4 text-center">
                      Concept site — submissions are simulated client-side and are not stored or
                      transmitted without a backend.
                    </p>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
