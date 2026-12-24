# NORTHLINE FITNESS

A premium concept website for a fictional strength & conditioning studio named **Northline Fitness** — built with React 19, Vite, Tailwind CSS v4, and Lucide React.

Designed with the aesthetic of a professional digital agency: dark industrial photography, bold condensed typography, restrained electric-lime accents, and sophisticated scroll-based interactions.

---

### Live Demo

https://northline-fitness.vercel.app/#top

---

## 📸 Screenshots

| Section | Preview |
| :--- | :--- |
| Hero | `![Hero section](placeholder-hero.png)` |
| Memberships | `![Membership pricing](placeholder-memberships.png)` |
| Class Schedule | `![Weekly schedule](placeholder-schedule.png)` |

> Replace `placeholder-*.png` with your own screenshots before publishing.

---

## 🚀 Features

| Feature | Description |
| :--- | :--- |
| **Dark Athletic Aesthetic** | Premium black-and-charcoal UI with electric-lime accent highlights |
| **Cinematic Hero Section** | Full-viewport gym photography background with gradient overlays and clear value proposition |
| **Responsive Navigation** | Fixed header that transitions on scroll; mobile-first menu with scroll-safe anchor navigation |
| **Training Programmes** | Editorial-style showcase of Strength, Conditioning, Functional Fitness, and Personal Training |
| **Membership Tiers** | Three-tiered pricing comparison (Essential / Performance / Elite) with interactive demo dialogs |
| **Interactive Class Schedule** | Weekly timetable with day-switching for realistic class browsing |
| **Enquiry Form** | Client-side validated contact form with simulated submission state — no data transmitted |
| **SEO & Accessibility** | Complete Open Graph / Twitter metadata and semantic, ARIA-friendly markup |

---

## 🛠 Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | React 19 |
| **Build Tool** | Vite |
| **Styling** | Tailwind CSS v4 |
| **Icons** | Lucide React |

---

## 📦 Installation & Setup

```bash
# Clone the repository
git clone <your-repository-url>
cd northline-fitness

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Production Build

```bash
# Generate optimized production build
npm run build

# Preview the production build locally
npm run preview
```

---

## 🗂 Project Structure

```text
northline-fitness/
├── index.html
├── public/
│   └── favicon.svg
├── src/
│   ├── App.jsx
│   ├── index.css
│   └── components/
│       ├── Navigation.jsx
│       ├── Hero.jsx
│       ├── About.jsx
│       ├── Programmes.jsx
│       ├── Memberships.jsx
│       ├── Trainers.jsx
│       ├── ClassSchedule.jsx
│       ├── Testimonials.jsx
│       ├── Contact.jsx
│       ├── Footer.jsx
│       └── helpers/...
└── package.json
```

---

## 📱 Responsive Design

The entire site is mobile-first with full responsiveness across desktop and mobile breakpoints. Key responsive behaviours:

- **Navigation**: Fixed header collapses into a full-screen mobile menu on small screens.
- **Hero**: Full-viewport photographic background adapts to any screen size while keeping text centered and legible.
- **Grid layouts**: Memberships and class schedule stack vertically on mobile, shift to multi-column layouts on larger screens.

---

## ⚠️ Important Note

**This is a fictional demo project.** Northline Fitness is not a real business, and all content (trainer profiles, testimonials, pricing, schedules) is placeholder demonstration material. This project was built purely for portfolio demonstration purposes.

- The contact form is frontend-only; submissions are simulated client-side and are not stored or transmitted.
- No API keys, secrets, or backend services are used.

---

## 📄 License

This project is a design concept for portfolio demonstration. Images are sourced from [Unsplash](https://unsplash.com/) and are free to use. Please replace all content and imagery before any real-world use.
