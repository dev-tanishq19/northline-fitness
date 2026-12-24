import { useState, useEffect } from 'react'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { NAV_LINKS, SITE } from '../data/content'
import { HERO } from '../data/content'

/**
 * Hero — cinematic full-viewport photographic opener with navigation overlay.
 * Dark, industrial gym photography with gradient overlays and clear value proposition.
 */
export default function Hero() {
  return (
    <section
      id="top"
      className="relative w-full min-h-[100svh] flex flex-col overflow-hidden"
      style={{ minHeight: '100svh' }}
    >
      {/* Cinematic gym photograph background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${HERO.image})`,
            backgroundPosition: 'center 30%',
          }}
          aria-hidden="true"
        />
        {/* Gradient overlays for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-transparent to-transparent" />
      </div>

      {/* Navigation overlay */}
      <div className="relative z-20">
        <NavigationOverlay />
      </div>

      {/* Hero content */}
      <div className="relative z-10 flex-1 flex items-center px-6 lg:px-10">
        <div className="mx-auto max-w-7xl w-full">
          <div className="max-w-4xl">
            {/* Studio label */}
            <div className="mb-6">
              <span className="eyebrow inline-flex items-center gap-3">
                <span className="h-px w-10 bg-lime" aria-hidden="true" />
                Strength & Conditioning
              </span>
            </div>

            {/* Main headline */}
            <h1 className="font-display uppercase leading-[0.88] tracking-tight text-[clamp(4rem,14vw,11rem)] mb-8">
              <span className="block">{HERO.headlineTop}</span>
              <span className="block text-lime">{HERO.headlineBottom}</span>
            </h1>

            {/* Description */}
            <p className="max-w-2xl text-mist text-lg sm:text-xl leading-relaxed mb-10">
              {HERO.statement}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-5">
              <a
                href="#membership"
                className="group inline-flex items-center justify-center gap-2 bg-lime text-ink font-condensed uppercase tracking-[0.15em] font-semibold px-8 py-4 transition-all duration-200 hover:bg-lime-soft hover:-translate-y-0.5"
              >
                EXPLORE MEMBERSHIPS
                <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#programmes"
                className="group inline-flex items-center justify-center gap-2 border border-white/30 text-white font-condensed uppercase tracking-[0.15em] font-semibold px-8 py-4 transition-all duration-200 hover:border-lime hover:text-lime"
              >
                VIEW TRAINING PROGRAMMES
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-fog/70 hover:text-lime transition-colors z-20"
        aria-label="Scroll to about section"
      >
        <span className="font-condensed uppercase tracking-[0.3em] text-[10px]">Scroll</span>
        <ChevronDown size={18} className="animate-scroll-cue" />
      </a>
    </section>
  )
}

/**
 * Navigation overlay that sits atop the hero background.
 * Transparent on scroll, solid with backdrop-blur when scrolled.
 */
function NavigationOverlay() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      // Update active link based on scroll position
      const scrollPosition = window.scrollY + 100
      for (const link of NAV_LINKS) {
        const targetId = link.href.replace('#', '')
        const targetElement = document.getElementById(targetId)
        if (targetElement) {
          const targetPosition = targetElement.offsetTop
          if (scrollPosition >= targetPosition - 100) {
            setActiveLink(link.href)
          }
        }
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Track active section for the scroll-spy indicator.
  useEffect(() => {
    const ids = ['top', ...NAV_LINKS.map((l) => l.href.slice(1))]
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          // Only set active for actual nav sections.
          setActiveLink(e.target.id === 'top' ? '' : `#${e.target.id}`)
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
  const handleMobileNav = (e, href) => {
    e.preventDefault()
    closeMenu()
    const id = href.replace('#', '')
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }, 60)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ink/90 backdrop-blur-md border-b border-line'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10 h-20" aria-label="Main navigation">
        {/* Logo */}
        <a href="#top" className="group flex items-center gap-2.5" aria-label="Northline Fitness home">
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
            const isActive = activeLink === link.href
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
