import { useEffect, useState, useCallback } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { NAV_LINKS, SITE } from '../data/content'

/**
 * Navigation — fixed header that transitions from transparent to solid
 * on scroll. Includes a full-screen mobile menu with smooth anchor scrolling.
 */
export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Track active section for the scroll-spy indicator. Also observes the
  // hero (#top) so the highlight clears when the user is back at the top.
  useEffect(() => {
    const ids = ['top', ...NAV_LINKS.map((l) => l.href.slice(1))]
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          // Only set active for actual nav sections.
          setActive(e.target.id === 'top' ? '' : `#${e.target.id}`)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const closeMenu = () => setOpen(false)

  // Mobile menu links lock body scroll while open, so a plain anchor jump
  // would be swallowed. Close the menu first, then smooth-scroll to the
  // target once the scroll lock has been released.
  const handleMobileNav = useCallback(
    (e, href) => {
      e.preventDefault()
      closeMenu()
      const id = href.replace('#', '')
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 60)
    },
    []
  )

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'bg-ink/90 backdrop-blur-md border-b border-line'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10 h-20" aria-label="Main navigation">
        {/* Logo */}
        <a href="#top" className="group flex items-center gap-2.5" onClick={closeMenu} aria-label="Northline Fitness home">
          <span className="flex h-9 w-9 items-center justify-center bg-lime text-ink font-display text-lg leading-none">
            N
          </span>
          <span className="font-condensed uppercase tracking-[0.28em] text-sm font-semibold">
            Northline
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`font-condensed uppercase tracking-[0.18em] text-sm transition-colors duration-200 relative py-2 group ${
                    isActive ? 'text-lime' : 'text-mist hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-px bg-lime transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              </li>
            )
          })}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <a
            href="#membership"
            className="inline-flex items-center gap-2 bg-lime text-ink font-condensed uppercase tracking-[0.15em] text-sm font-semibold px-6 py-3 transition-all duration-200 hover:bg-lime-soft hover:-translate-y-0.5"
          >
            Join Northline
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden inline-flex h-11 w-11 items-center justify-center text-white hover:text-lime transition-colors"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`md:hidden fixed inset-0 top-20 bg-ink/98 backdrop-blur-xl transition-all duration-300 flex flex-col ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav className="flex flex-1 flex-col justify-center px-8 gap-2" aria-label="Mobile navigation">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleMobileNav(e, link.href)}
              className="group flex items-baseline gap-4 py-4 border-b border-line"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <span className="text-fog font-condensed text-sm">0{i + 1}</span>
              <span className="font-display uppercase text-4xl text-white group-hover:text-lime transition-colors">
                {link.label}
              </span>
            </a>
          ))}
        </nav>
        <div className="px-8 pb-10">
          <a
            href="#membership"
            onClick={(e) => handleMobileNav(e, '#membership')}
            className="flex w-full items-center justify-center gap-2 bg-lime text-ink font-condensed uppercase tracking-[0.15em] font-semibold px-6 py-4"
          >
            Join Northline
            <ArrowUpRight size={18} />
          </a>
          <p className="text-center text-fog text-xs mt-4 font-condensed uppercase tracking-[0.2em]">
            {SITE.address}
          </p>
        </div>
      </div>
    </header>
  )
}
