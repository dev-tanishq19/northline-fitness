# NORTHLINE FITNESS

A premium, dark athletic concept website for a fictional strength & conditioning studio named **Northline Fitness**.

Designed to look like the output of a professional digital agency — cinematic gym photography, bold condensed typography, electric-lime accents, editorial asymmetric layouts, and sophisticated hover effects. No generic gym template.

> ⚠️ **This is a concept / demo project.** All content — names, trainers, testimonials, prices and class timings — is fictional. Form submissions are simulated on the frontend only and are **not stored or sent anywhere** without a backend.

---

## ✨ Tech Stack

- **React 19** — component-driven UI
- **Vite** — fast build tooling and dev server
- **Tailwind CSS v4** — utility-first styling with a custom theme
- **Lucide React** — icon set

## 🚀 Getting Started

```bash
# install dependencies
npm install

# start the dev server
npm run dev

# production build (outputs to /dist)
npm run build

# preview the production build
npm run preview
```

## 🗂 Project Structure

```
northline-fitness/
├── index.html                  # SEO metadata, fonts, root element
├── public/
│   └── favicon.svg             # brand favicon
├── src/
│   ├── main.jsx                # React entry point
│   ├── index.css               # Tailwind theme + base styles + utilities
│   ├── App.jsx                 # page composition (section order)
│   ├── components/
│   │   ├── Navigation.jsx      # fixed header, scroll-spy, mobile menu
│   │   ├── Hero.jsx            # cinematic full-viewport opener
│   │   ├── About.jsx           # studio intro w/ asymmetric imagery
│   │   ├── Programmes.jsx      # 4 training programmes, editorial rows
│   │   ├── Memberships.jsx     # 3 tiers, demo pricing, CTA dialog
│   │   ├── Trainers.jsx        # coach grid w/ hover bio reveal
│   │   ├── ClassSchedule.jsx   # interactive weekly schedule (day tabs)
│   │   ├── Testimonials.jsx    # clearly-labelled demo testimonials
│   │   ├── Contact.jsx         # validated enquiry form (frontend-only)
│   │   ├── Footer.jsx          # contact, nav, socials, watermark
│   │   ├── Marquee.jsx         # infinite scrolling brand strip
│   │   ├── Reveal.jsx          # scroll-triggered fade/rise animation
│   │   └── SectionHeading.jsx  # reusable editorial section header
│   └── data/
│       └── content.js          # all site content in one place
```

## 🎨 Design System

| Token        | Value      | Usage                                  |
| ------------ | ---------- | -------------------------------------- |
| `ink`        | `#0a0a0b`  | Primary background                     |
| `charcoal`   | `#131316`  | Section / card background              |
| `panel`      | `#1a1a1e`  | Raised panels                          |
| `line`       | `#26262b`  | Borders / dividers                     |
| `lime`       | `#c9f31e`  | Accent — CTAs, highlights              |
| `mist`       | `#9a9aa2`  | Body text on dark                      |
| `fog`        | `#6d6d75`  | Muted / secondary text                 |

**Typography**

- **Anton** — display headlines (condensed, uppercase)
- **Oswald** — condensed subheads, labels, nav
- **Inter** — body copy

## ⚙️ Features

- ✅ Fully responsive (mobile-first, desktop + mobile nav)
- ✅ Scroll-spy navigation with animated active states
- ✅ Smooth anchor scrolling across all sections (mobile scroll-lock issues resolved)
- ✅ Scroll-triggered reveal animations (respects `prefers-reduced-motion`)
- ✅ Interactive weekly class schedule with day switching
- ✅ Membership CTAs that open a demo dialog and scroll to the enquiry form
- ✅ Client-side form validation (name, email, phone, message) with explicit demo messaging
- ✅ SEO metadata (title, description, Open Graph, Twitter cards with absolute fallback images)
- ✅ Accessible markup (semantic sections, ARIA labels, focus states, unique DOM IDs)
- ✅ Hero section: Cinematic full-viewport photographic background with clear value proposition and CTAs

## 🔒 Security & Privacy

- **No API keys or secrets** are included anywhere.
- The contact form is **frontend-only**. It validates and simulates a submission; no data is persisted or transmitted. A backend + environment variables would be required to make it live.

## 📄 License

This is a design concept for portfolio demonstration. Images are sourced from Unsplash (free to use). Please replace all content and imagery before any real-world use.
