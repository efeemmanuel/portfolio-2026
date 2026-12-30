# Efe Emmanuel Obaro, Fullstack Software Engineer

A React + Vite + Tailwind CSS portfolio site.

## Getting Started

```bash
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

## Build for Production

```bash
npm run build
npm run preview
```

## Stack
- React 18
- Vite 5
- Tailwind CSS 3
- React Router v6
- GSAP and Lenis

## Pages
- `/`: opening, projects, experience, problems solved, process, contact
- `/projects/atlas`, `/projects/referchain`, `/projects/syncflow`: case studies

## Where to change things
- Words on the home page, links and email: `src/data/content.js`
- Case studies: `src/data/cases.js`
- The dots behind the page: `src/components/DotField.jsx`
- Resume: replace `public/Efe_Emmanuel_Obaro_Resume.pdf`

Motion uses GSAP ScrollTrigger and Lenis. Visitors who ask their device for reduced motion get a still page.
