import { useState } from 'react'
import { Check, ArrowRight, Info } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { MEMBERSHIPS } from '../data/content'

/**
 * Memberships — three fictional tiers with demo pricing. CTAs open a
 * confirmation dialog and scroll to the contact form. Concept only.
 */
export default function Memberships() {
  const [selected, setSelected] = useState(null)

  const handleSelect = (membership) => {
    setSelected(membership)
    // Give the dialog a tick to render, then scroll the form into view.
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    }, 80)
  }

  return (
    <section id="membership" className="relative py-24 sm:py-32 bg-ink scroll-mt-20 overflow-hidden">
      {/* Decorative background word */}
      <span
        className="absolute -top-4 right-0 font-display uppercase text-[clamp(6rem,18vw,16rem)] leading-none text-white/[0.03] select-none pointer-events-none"
        aria-hidden="true"
      >
        Northline
      </span>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          align="center"
          eyebrow="Membership"
          title={
            <>
              Choose your <span className="text-lime">level.</span>
            </>
          }
          sub="Simple monthly pricing. No contracts, no hidden fees — cancel anytime. Demo pricing shown for concept purposes only."
        />

        <div className="mt-16 grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {MEMBERSHIPS.map((plan, i) => (
            <Reveal key={plan.id} delay={i * 100} className="h-full">
              <article
                className={`relative flex h-full flex-col border p-8 lg:p-10 transition-all duration-300 hover:-translate-y-2 ${
                  plan.highlighted
                    ? 'border-lime bg-charcoal shadow-[0_0_60px_-15px_rgba(201,243,30,0.35)]'
                    : 'border-line bg-charcoal hover:border-fog'
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-lime text-ink font-condensed uppercase tracking-[0.2em] text-[11px] font-semibold px-4 py-1">
                    Most popular
                  </span>
                )}

                <h3 className="font-display uppercase text-3xl tracking-tight">{plan.name}</h3>
                <p className="text-mist text-sm mt-2">{plan.blurb}</p>

                <div className="mt-6 flex items-end gap-1">
                  <span className="font-display text-6xl leading-none">
                    <span className="align-top text-2xl text-fog">$</span>
                    {plan.price}
                  </span>
                  <span className="text-fog font-condensed uppercase tracking-widest text-xs mb-1.5">
                    {plan.period}
                  </span>
                </div>

                <ul className="mt-8 space-y-3 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-white/80">
                      <Check size={16} className={`shrink-0 mt-0.5 ${plan.highlighted ? 'text-lime' : 'text-fog'}`} />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => handleSelect(plan)}
                  className={`mt-10 inline-flex w-full items-center justify-center gap-2 font-condensed uppercase tracking-[0.15em] text-sm font-semibold px-6 py-4 transition-all duration-200 ${
                    plan.highlighted
                      ? 'bg-lime text-ink hover:bg-lime-soft hover:-translate-y-0.5'
                      : 'border border-white/25 text-white hover:border-lime hover:text-lime'
                  }`}
                >
                  Choose {plan.name}
                  <ArrowRight size={16} />
                </button>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mt-10 flex items-center justify-center gap-2 text-fog text-sm text-center">
            <Info size={15} className="shrink-0 text-lime" />
            All prices are fictional demo figures. This is a concept website — no real payments are processed.
          </p>
        </Reveal>
      </div>

      {/* Confirmation dialog */}
      {selected && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/80 backdrop-blur-sm p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="membership-dialog-title"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-md border border-line bg-charcoal p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="eyebrow">Concept demo</span>
            <h3 id="membership-dialog-title" className="font-display uppercase text-3xl mt-3 tracking-tight">
              {selected.name} selected
            </h3>
            <p className="text-mist mt-3 leading-relaxed text-sm">
              You're viewing a concept website. No payment is collected and no account is created.
              To simulate joining, head to the enquiry form below and tell us which tier you're interested in.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <span className="text-fog font-condensed uppercase tracking-widest text-xs">Demo price</span>
              <span className="font-display text-3xl text-lime">${selected.price}</span>
              <span className="text-fog text-xs">{selected.period}</span>
            </div>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="mt-8 w-full border border-white/25 text-white font-condensed uppercase tracking-[0.15em] text-sm font-semibold px-6 py-4 hover:border-lime hover:text-lime transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
