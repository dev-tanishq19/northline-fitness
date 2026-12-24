import Reveal from './Reveal'
import { ABOUT } from '../data/content'

/**
 * About — introduces the studio with an asymmetric image composition,
 * a floating secondary image and stat blocks.
 */
export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 bg-ink scroll-mt-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Image composition */}
          <div className="relative">
            <Reveal>
              <div className="relative overflow-hidden aspect-[4/5]">
                <img
                  src={ABOUT.image}
                  alt="Rows of training equipment inside the Northline studio"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
              </div>
            </Reveal>

            {/* Floating secondary image */}
            <Reveal delay={150} className="absolute -bottom-10 -right-4 sm:right-8 w-44 sm:w-60">
              <div className="overflow-hidden border-4 border-ink aspect-[3/4] shadow-2xl animate-float">
                <img
                  src={ABOUT.imageSecondary}
                  alt="Athlete performing a kettlebell exercise"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </Reveal>

            {/* Accent block */}
            <div className="absolute -top-5 -left-2 hidden sm:block">
              <span className="font-display text-stroke text-7xl select-none" aria-hidden="true">
                NL
              </span>
            </div>
          </div>

          {/* Text */}
          <div>
            <Reveal>
              <span className="eyebrow inline-flex items-center gap-2">
                <span className="h-px w-8 bg-lime" aria-hidden="true" />
                {ABOUT.eyebrow}
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="font-display uppercase text-5xl sm:text-6xl lg:text-7xl leading-[0.95] mt-5 tracking-tight">
                {ABOUT.heading}
              </h2>
            </Reveal>

            <div className="mt-7 space-y-5 max-w-lg">
              {ABOUT.paragraphs.map((p, i) => (
                <Reveal key={i} delay={140 + i * 60}>
                  <p className="text-mist leading-relaxed text-base sm:text-lg">{p}</p>
                </Reveal>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-px bg-line border border-line max-w-lg">
              {ABOUT.stats.map((stat, i) => (
                <Reveal key={stat.label} delay={200 + i * 60} className="bg-ink px-4 py-5">
                  <div className="font-display text-2xl sm:text-3xl text-lime">{stat.value}</div>
                  <div className="text-fog font-condensed uppercase tracking-[0.12em] text-[11px] mt-1">
                    {stat.label}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
