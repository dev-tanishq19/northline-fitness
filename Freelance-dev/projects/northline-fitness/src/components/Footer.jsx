import { ArrowUpRight } from 'lucide-react'
import { NAV_LINKS, SITE, FOOTER } from '../data/content'

// Hoisted so it isn't evaluated during render (purity).
const CURRENT_YEAR = new Date().getFullYear()

// Brand icons (Instagram/YouTube/Facebook were removed from lucide-react
// core in v1.x), so we use lightweight inline SVG brand marks instead.
const BrandIcon = ({ d, viewBox = '0 0 24 24' }) => (
  <svg
    width="18"
    height="18"
    viewBox={viewBox}
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
)

const BRAND_PATHS = {
  instagram:
    'M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.13 1.38C1.35 2.68.93 3.35.63 4.14.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13.67.66 1.34 1.08 2.13 1.38.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.13-1.38c.66-.67 1.08-1.34 1.38-2.13.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.13A5.88 5.88 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.41-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z',
  youtube:
    'M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z',
  facebook:
    'M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.49 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.49h-2.79V24C19.61 23.09 24 18.1 24 12.07z',
}

export default function Footer() {
  const socials = [
    { label: 'Instagram', href: 'https://instagram.com', d: BRAND_PATHS.instagram },
    { label: 'YouTube', href: 'https://youtube.com', d: BRAND_PATHS.youtube },
    { label: 'Facebook', href: 'https://facebook.com', d: BRAND_PATHS.facebook },
  ]

  return (
    <footer className="relative border-t border-line bg-ink overflow-hidden">
      {/* Large watermark wordmark */}
      <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-16 pb-8">
        <div className="grid md:grid-cols-12 gap-10 md:gap-8">
          {/* Brand + about */}
          <div className="md:col-span-5">
            <a href="#top" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center bg-lime text-ink font-display text-lg leading-none">
                N
              </span>
              <span className="font-condensed uppercase tracking-[0.28em] text-sm font-semibold">
                Northline
              </span>
            </a>
            <p className="text-mist text-sm leading-relaxed mt-5 max-w-sm">{FOOTER.about}</p>

            <div className="flex gap-3 mt-7">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${SITE.name} on ${s.label}`}
                  className="flex h-11 w-11 items-center justify-center border border-line text-mist hover:text-ink hover:bg-lime hover:border-lime transition-all duration-200"
                >
                  <BrandIcon d={s.d} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigate */}
          <div className="md:col-span-3">
            <h3 className="font-condensed uppercase tracking-[0.2em] text-fog text-xs mb-5">Navigate</h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/75 hover:text-lime transition-colors text-sm inline-flex items-center gap-1.5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="font-condensed uppercase tracking-[0.2em] text-fog text-xs mb-5">Contact</h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li>{SITE.address}</li>
              <li>
                <a href={`mailto:${SITE.email}`} className="hover:text-lime transition-colors">
                  {SITE.email}
                </a>
              </li>
              <li>
                <a href={`tel:${SITE.phone.replace(/[^+\d]/g, '')}`} className="hover:text-lime transition-colors">
                  {SITE.phone}
                </a>
              </li>
            </ul>
            <a
              href="#top"
              className="inline-flex items-center gap-2 mt-6 font-condensed uppercase tracking-[0.15em] text-xs text-fog hover:text-lime transition-colors"
            >
              Back to top
              <ArrowUpRight size={14} className="rotate-[-90deg]" />
            </a>
          </div>
        </div>
      </div>

      {/* Watermark */}
      <div className="select-none pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="font-display uppercase text-center text-[clamp(4rem,20vw,17rem)] leading-[0.8] text-white/[0.04] -mb-[0.14em] tracking-tight">
          Northline
        </div>
      </div>

      {/* Legal bar */}
      <div className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-fog text-xs">
            © {CURRENT_YEAR} {SITE.name}. Concept website — all content is fictional demo material.
          </p>
          <p className="text-fog text-xs font-condensed uppercase tracking-[0.15em]">
            Built for more.
          </p>
        </div>
      </div>
    </footer>
  )
}
