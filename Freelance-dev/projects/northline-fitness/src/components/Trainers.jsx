import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { TRAINERS } from '../data/content'

/**
 * Trainers — editorial grid of fictional coaching profiles with
 * hover-reveal bios over portrait imagery.
 */
export default function Trainers() {
  return (
    <section id="trainers" className="relative py-24 sm:py-32 bg-charcoal scroll-mt-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            eyebrow="The Coaches"
            title={
              <>
                Meet the <span className="text-lime">team.</span>
              </>
            }
          />
          <Reveal delay={150}>
            <p className="text-mist max-w-sm md:text-right md:pb-2">
              Six specialist coaches. Zero egos. Every one of them obsessed with your progress.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRAINERS.map((trainer, i) => (
            <Reveal key={trainer.id} delay={i * 80} className="h-full">
              <article className="group relative overflow-hidden aspect-[3/4] border border-line bg-ink">
                <img
                  src={trainer.image}
                  alt={`Portrait of ${trainer.name}, ${trainer.role}`}
                  className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />

                {/* Bio slide-up on hover */}
                <div className="absolute inset-x-0 bottom-0 p-6 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-white/85 text-xs leading-relaxed">{trainer.bio}</p>
                </div>

                {/* Name plate */}
                <div className="absolute inset-x-0 bottom-0 p-6 transition-transform duration-300 group-hover:-translate-y-16">
                  <span className="font-condensed uppercase tracking-[0.15em] text-[11px] text-lime">
                    {trainer.specialty}
                  </span>
                  <h3 className="font-display uppercase text-2xl mt-1 tracking-tight">{trainer.name}</h3>
                  <p className="font-condensed uppercase tracking-[0.12em] text-fog text-xs mt-1">
                    {trainer.role}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
