import { useState } from 'react'
import { Users, Clock } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { SCHEDULE } from '../data/content'

// Category colour mapping for visual distinction.
const CATEGORY_STYLES = {
  Strength: 'text-lime border-lime/40',
  Conditioning: 'text-sky-400 border-sky-400/40',
  Functional: 'text-orange-400 border-orange-400/40',
  Personal: 'text-purple-400 border-purple-400/40',
  Recovery: 'text-emerald-400 border-emerald-400/40',
  Open: 'text-fog border-fog/40',
}

/**
 * ClassSchedule — interactive weekly schedule. Users switch between
 * days via the day tabs and see the classes for that day animate in.
 */
export default function ClassSchedule() {
  const [activeDay, setActiveDay] = useState(0)
  const day = SCHEDULE[activeDay]

  return (
    <section id="schedule" className="relative py-24 sm:py-32 bg-ink scroll-mt-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Weekly Schedule"
          title={
            <>
              Your week, <span className="text-lime">mapped.</span>
            </>
          }
          sub="Switch between days to see what's on the floor. Every class is coach-led and capped for quality. Demo schedule — timings are illustrative."
        />

        {/* Day tabs */}
        <Reveal delay={120}>
          <div
            className="mt-12 flex flex-wrap gap-2 border-b border-line"
            role="tablist"
            aria-label="Select day of the week"
          >
            {SCHEDULE.map((d, i) => (
              <button
                key={d.day}
                role="tab"
                aria-selected={i === activeDay}
                onClick={() => setActiveDay(i)}
                className={`font-condensed uppercase tracking-[0.15em] text-sm px-5 py-3 transition-all duration-200 border-b-2 -mb-px ${
                  i === activeDay
                    ? 'text-ink bg-lime border-lime font-semibold'
                    : 'text-mist border-transparent hover:text-white hover:border-fog'
                }`}
              >
                {d.day}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Classes for active day */}
        <div key={activeDay} className="mt-8 space-y-3">
          {day.classes.map((slot, i) => {
            const catStyle = CATEGORY_STYLES[slot.cls.category] || 'text-fog border-fog/40'
            return (
              <div
                key={`${slot.time}-${slot.cls.name}`}
                className="reveal is-visible group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 border border-line bg-charcoal px-6 py-5 transition-all duration-300 hover:border-lime/50 hover:-translate-x-0"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <div className="flex items-center gap-2 sm:w-28 shrink-0">
                  <Clock size={15} className="text-lime" />
                  <span className="font-condensed text-lg tracking-wide text-white">{slot.time}</span>
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="font-condensed uppercase tracking-[0.12em] text-base font-semibold">
                      {slot.cls.name}
                    </h3>
                    <span className={`inline-flex items-center border px-2 py-0.5 font-condensed uppercase tracking-[0.15em] text-[10px] ${catStyle}`}>
                      {slot.cls.category}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-fog font-condensed uppercase tracking-[0.12em] text-xs sm:text-right">
                  <Users size={14} />
                  {slot.cls.coach}
                </div>
              </div>
            )
          })}
        </div>

        <Reveal delay={100}>
          <p className="mt-8 text-fog text-sm">
            Classes are included with the <span className="text-white">Performance</span> and{' '}
            <span className="text-white">Elite</span> memberships. Drop-in passes available for members.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
