import { ArrowUpRight, Clock, Gauge, Check } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import Marquee from './Marquee'
import { PROGRAMMES } from '../data/content'

/**
 * Programmes — four training programmes presented as alternating
 * editorial rows with oversized indices, imagery and feature lists.
 */
export default function Programmes() {
  return (
    <section id="programmes" className="relative bg-charcoal scroll-mt-20">
      <Marquee items={['Strength', 'Conditioning', 'Discipline', 'Focus', 'Consistency', 'Results']} />

      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-24 sm:py-32">
        <SectionHeading
          eyebrow="Training Programmes"
          title={
            <>
              Train with <span className="text-lime">intent.</span>
            </>
          }
          sub="Four distinct programmes, one philosophy: every session should move you measurably closer to your goal. Choose your discipline — or let us build the mix."
        />

        <div className="mt-16 lg:mt-24 space-y-20 lg:space-y-28">
          {PROGRAMMES.map((programme, i) => {
            const flipped = i % 2 === 1
            const isLime = programme.accent === 'lime'

            return (
              <article
                key={programme.id}
                id={programme.id}
                className="group grid lg:grid-cols-12 gap-8 lg:gap-12 items-center scroll-mt-28"
              >
                {/* Image column */}
                <div className={`lg:col-span-7 ${flipped ? 'lg:order-2' : ''}`}>
                  <Reveal>
                    <div className="relative overflow-hidden aspect-[16/10]">
                      <img
                        src={programme.image}
                        alt={`${programme.title} training session`}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      {/* Oversized index */}
                      <span
                        className="absolute -bottom-6 left-4 font-display text-[7rem] sm:text-[9rem] leading-none select-none transition-opacity duration-300"
                        aria-hidden="true"
                      >
                        <span className={isLime ? 'text-stroke-lime' : 'text-stroke'}>{programme.index}</span>
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </Reveal>
                </div>

                {/* Text column */}
                <div className={`lg:col-span-5 ${flipped ? 'lg:order-1' : ''}`}>
                  <Reveal delay={100}>
                    <span className="font-condensed uppercase tracking-[0.25em] text-fog text-xs">
                      {programme.tagline}
                    </span>
                    <h3 className="font-display uppercase text-4xl sm:text-5xl leading-[0.95] mt-3 tracking-tight">
                      {programme.title}
                    </h3>
                    <p className="text-mist leading-relaxed mt-4">{programme.description}</p>

                    {/* Meta */}
                    <div className="flex flex-wrap gap-6 mt-6">
                      <span className="inline-flex items-center gap-2 text-fog font-condensed uppercase tracking-[0.12em] text-xs">
                        <Clock size={14} className="text-lime" />
                        {programme.duration}
                      </span>
                      <span className="inline-flex items-center gap-2 text-fog font-condensed uppercase tracking-[0.12em] text-xs">
                        <Gauge size={14} className="text-lime" />
                        {programme.intensity} intensity
                      </span>
                    </div>

                    {/* Features */}
                    <ul className="mt-6 space-y-2.5">
                      {programme.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3 text-sm text-white/80">
                          <Check size={15} className={`shrink-0 ${isLime ? 'text-lime' : 'text-white/50'}`} />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <a
                      href="#membership"
                      className="inline-flex items-center gap-2 mt-8 font-condensed uppercase tracking-[0.15em] text-sm font-semibold text-white hover:text-lime transition-colors group/link"
                    >
                      View membership
                      <ArrowUpRight size={16} className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </a>
                  </Reveal>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
