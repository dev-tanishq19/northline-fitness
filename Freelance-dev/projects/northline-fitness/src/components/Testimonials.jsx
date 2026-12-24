import { Quote } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { TESTIMONIALS } from '../data/content'

/**
 * Testimonials — clearly labelled fictional placeholder reviews.
 * Presented as an editorial row of quote cards.
 */
export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-32 bg-charcoal scroll-mt-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          align="center"
          eyebrow="Member Stories"
          title={
            <>
              Real people. <span className="text-lime">Real progress.</span>
            </>
          }
          sub="These are fictional placeholder testimonials shown for demonstration purposes only."
        />

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 100} className="h-full">
              <figure className="relative flex h-full flex-col border border-line bg-ink p-8 transition-all duration-300 hover:border-lime/40 hover:-translate-y-1">
                <Quote size={36} className="text-lime/30" aria-hidden="true" />

                <blockquote className="mt-5 flex-1 text-white/85 leading-relaxed text-sm sm:text-base">
                  "{t.quote}"
                </blockquote>

                <figcaption className="mt-6 pt-6 border-t border-line">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="font-condensed uppercase tracking-[0.12em] font-semibold text-white">
                        {t.name}
                      </div>
                      <div className="text-fog font-condensed uppercase tracking-[0.1em] text-xs mt-0.5">
                        {t.role}
                      </div>
                    </div>
                    <span className="inline-flex items-center border border-lime/30 px-2 py-0.5 font-condensed uppercase tracking-[0.15em] text-[10px] text-lime">
                      {t.highlight}
                    </span>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
