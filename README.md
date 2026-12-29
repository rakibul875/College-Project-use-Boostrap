# Elevate Digital — Creative Digital Agency Website

A modern, responsive, frontend-only business website for **Elevate Digital**, a creative digital agency, built with **HTML5**, **CSS3**, **Bootstrap 5.3**, **Bootstrap Icons**, and **Vanilla JavaScript**.

## Features

- **Responsive Sticky Navbar** — White top navigation bar with brand logo, centered links, active link highlight, mobile hamburger menu, and subtle scroll shadow.
- **Hero Section** — Two-column layout with gradient headline, dual CTA buttons, trust indicators, editorial studio visual, decorative shapes, and animated floating info cards.
- **About Us** — Agency story paired with a studio team photo and floating achievement cards (`50+ Projects Completed`, `30+ Happy Clients`).
- **Services** — 6 equal-height Bootstrap service cards (*Web Development*, *UI/UX Design*, *Digital Marketing*, *Brand Identity*, *SEO Optimization*, *E-commerce Solutions*).
- **Why Choose Us** — Two-column layout highlighting 4 core strengths with soft-tinted icons.
- **Work Process** — 4-step horizontal timeline (*Discovery*, *Planning*, *Development*, *Launch*) with a connecting line on desktop.
- **Projects (Portfolio)** — 3 equal-height project showcase cards with rounded image frames and hover zoom effects.
- **Testimonials** — 3 sample client review cards with five-star ratings, quote icons, and monogram avatars.
- **Pricing** — 3 sample pricing tiers (*Starter*, highlighted *Professional* with **Popular** badge, and *Business*) with check-icon feature lists.
- **Contact** — Two-column layout with contact details and a static, UI-only Bootstrap form.
- **Footer** — 4-column dark footer with quick links, services, contact info, social media icons, and copyright notice.

## Tech Stack

- **HTML5** (semantic markup)
- **CSS3** (custom properties, Flexbox/Grid helpers, subtle hover & floating animations, responsive media queries, `prefers-reduced-motion` support)
- **Bootstrap 5.3.3** (via jsDelivr CDN)
- **Bootstrap Icons 1.11.3** (via jsDelivr CDN)
- **Google Fonts** (`Plus Jakarta Sans` & `Inter`)
- **Vanilla JavaScript** (navbar scroll shadow, active link switching, mobile menu auto-close)

## Color Palette

| Role | Color |
| :--- | :--- |
| Primary | `#4F46E5` |
| Secondary | `#7C3AED` |
| Background | `#FFFFFF` |
| Light Background | `#F8FAFC` |
| Body Text | `#111827` |
| Footer Background | `#0F172A` |

## Project Structure

```text
Collage-project-use-Boostrap/
├── index.html                    # Main page markup (all sections)
├── style.css                     # Custom styles & responsive breakpoints
├── script.js                     # Lightweight Vanilla JS for navbar interactions
├── README.md                     # Project documentation
└── assets/
    ├── hero-agency.jpg           # Hero studio visual
    ├── about-team.jpg            # About Us team photo
    ├── why-choose-us.jpg         # Why Choose Us teamwork photo
    ├── project-ecommerce.jpg     # E-commerce portfolio mockup
    ├── project-dashboard.jpg     # Business dashboard portfolio mockup
    └── project-branding.jpg      # Brand identity portfolio mockup
```

## Getting Started

1. Clone or download this repository.
2. Open `index.html` directly in any modern web browser.
   - *(Optional)* Use VS Code's **Live Server** extension or run a local server:
     ```bash
     python -m http.server 8000
     ```
     Then visit `http://localhost:8000`.

> **Note:** An internet connection is needed to load the Bootstrap 5.3, Bootstrap Icons, and Google Fonts CDNs. All images are stored locally inside `assets/`.

## Notes

- This is a **static, frontend-only** website with no backend, database, or API calls.
- The contact form is for visual demonstration only and does not submit data.
- Testimonials, project previews, and pricing plans contain sample demonstration content.
- No frameworks such as React or Tailwind CSS are used.

## License

Created for educational and portfolio demonstration purposes.
