# Aangan Interiors — sample website

A sample website for an Indian interior design and turnkey build studio, built to show to prospective clients. The studio, projects, reviews, stats and prices are placeholder content, and there is deliberately no contact information on the site.

## Stack

- Next.js 16 (App Router, Cache Components) with React 19 and TypeScript
- Tailwind CSS 4
- GSAP (ScrollTrigger, SplitText, Flip, Draggable, CustomEase) with `@gsap/react`
- Lenis smooth scrolling

## Pages

| Route | What it is |
| --- | --- |
| `/` | Homepage: hero slideshow with lead form, stats, services, projects, before/after slider, kitchen collections, process, ₹ cost estimator, packages, Indian craft, reviews, FAQ, journal |
| `/projects`, `/projects/[slug]` | Filterable project archive and eight case studies with photo lightbox |
| `/services` | Nine services with inclusions and starting prices |
| `/about` | Studio story, timeline, team, factory, image credits |
| `/contact` | Consultation request form |
| `/journal`, `/journal/[slug]` | Design insight articles |

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck
npm run lint
```

## Re-branding for a client

- Studio name, copy, services, packages, FAQ: `src/lib/site.ts`
- Projects: `src/lib/projects.ts`
- Journal articles: `src/lib/journal.ts`
- Colours and type: `src/app/globals.css`
- Set `NEXT_PUBLIC_SITE_URL` to the live domain for canonical URLs and the sitemap.

The lead form (`src/app/actions.ts`) validates submissions and logs them on the server; connect it to email, a CRM or the WhatsApp Business API before using it for a real studio.

## Images

Photography is library imagery from Unsplash and Wikimedia Commons, validated and curated by the scripts in `scripts/` (`npm run assets:scrape`, `npm run assets:curate`) into `src/data/scraped-assets.json`. Credits and licences are listed on the About page. Replace with the studio's own photography before launch.
