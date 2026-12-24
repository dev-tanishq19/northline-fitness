/**
 * Marquee — an infinite horizontal scrolling strip.
 * The content is duplicated to create a seamless loop.
 */
export default function Marquee({ items = [], className = '' }) {
  const row = items.length ? items : ['Strength', 'Conditioning', 'Discipline', 'Focus', 'Consistency']

  return (
    <div className={`overflow-hidden border-y border-line bg-charcoal ${className}`} aria-hidden="true">
      <div className="flex whitespace-nowrap animate-marquee py-5">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center">
            {row.map((item, i) => (
              <span key={`${dup}-${i}`} className="flex items-center">
                <span className="font-display uppercase text-2xl sm:text-3xl text-fog px-6 tracking-wide">
                  {item}
                </span>
                <span className="text-lime text-xl" aria-hidden="true">
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
