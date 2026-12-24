import { useEffect, useRef, useState } from 'react'

/**
 * Reveal — wraps children in a scroll-triggered fade/rise animation.
 * Uses IntersectionObserver, respects prefers-reduced-motion, and
 * adds an `is-visible` class once the element enters the viewport.
 */
export default function Reveal({
  children,
  as: Tag = 'div',
  delay = 0,
  className = '',
  ...props
}) {
  const ref = useRef(null)
  // Respect reduced-motion from the start — avoids a synchronous
  // setState in the effect and keeps the animation opt-out instant.
  const [visible, setVisible] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    const node = ref.current
    if (!node || visible) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [visible])

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...props}
    >
      {children}
    </Tag>
  )
}
