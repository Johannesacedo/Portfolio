# Johannes Acedo — Portfolio

Personal portfolio for a Senior Full-Stack .NET Developer, built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Features

- Dark-first design with a persisted light/dark toggle (no flash on load)
- Sections: Hero, About, Skills, Experience timeline, Projects (filterable case studies), Services, Development Approach, Contact, Footer
- Architecture diagrams for client projects whose source code is private
- Working contact form: client and server validation, honeypot, basic rate limiting, delivery through Resend or any JSON webhook
- Downloadable PDF resume generated from the same data files
- SEO: metadata, Open Graph image, JSON-LD `Person` schema, sitemap, and robots.txt
- Accessibility: semantic landmarks, skip link, keyboard-friendly mobile menu and dialog, respects `prefers-reduced-motion`
- Fully static output (all routes prerendered)

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

| Script              | Purpose                                              |
| ------------------- | ---------------------------------------------------- |
| `npm run dev`       | Start the development server                         |
| `npm run build`     | Create a production build                            |
| `npm start`         | Serve the production build                           |
| `npm run lint`      | Run ESLint                                           |
| `npm run typecheck` | Type-check with TypeScript                           |
| `npm run resume`    | Regenerate `public/resume/Johannes-Acedo-Resume.pdf` |

## Editing content

Content lives in `src/data`, separate from the components:

| File                     | What it controls                                                       |
| ------------------------ | ---------------------------------------------------------------------- |
| `src/data/site.ts`       | Name, roles, tagline, email, socials, location, years of experience, resume path, profile image |
| `src/data/resume.ts`     | Resume-only details: phone, headline, summary, skill lines, teaching roles, education |
| `src/data/skills.ts`     | Skill categories, icons, and proficiency tiers (`core` / `advanced` / `working`) |
| `src/data/experience.ts` | Experience timeline entries, with key projects and technical environments |
| `src/data/projects.ts`   | Project case studies: problem, solution, impact, role, stack, architecture |
| `src/data/services.ts`   | Services and development approach steps                                |

> **Placeholders to replace before publishing:** the GitHub and LinkedIn URLs in `site.ts`, the site URL
> (`NEXT_PUBLIC_SITE_URL`), and the project entries marked `confidentiality: "anonymized"` in `projects.ts`.
> These are the AI-powered and payment-integration examples.

> **Privacy:** the phone number in `resume.ts` appears only in the downloadable PDF. Import `resume.ts` only from
> Server Components so it never ends up in client JavaScript.

### Profile photo

Add an image such as `public/images/profile.jpg`, then set `profileImage: "/images/profile.jpg"` in `src/data/site.ts`.
It's served through `next/image`. Until you set one, a monogram placeholder is shown.

### Project screenshots

Add a screenshot under `public/images/projects/` and set the project's `image` field. Remove any client-identifying
details from it first. Projects without an image show an architecture diagram built from the `architecture` array.
Add `links.github` or `links.live` to show source or demo buttons.

### Resume

`npm run resume` builds a two-page PDF from `site.ts`, `resume.ts`, and `experience.ts`. It includes clickable email
and profile links. Run it again after you edit any of those files. You can also replace
`public/resume/Johannes-Acedo-Resume.pdf` with your own designed resume using the same file name, or change
`resume.href` and `resume.fileName` in `site.ts`.

## Contact form setup

The form posts to a Server Action (`src/app/actions/contact.ts`), which validates the input and sends it with the
first transport that's configured (`src/lib/mailer.ts`):

1. **Resend:** set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and optionally `CONTACT_FROM_EMAIL`. The sender must be on a domain you've verified in Resend.
2. **Webhook:** set `CONTACT_WEBHOOK_URL` to a Formspree endpoint, Zapier/Make/n8n webhook, or similar. It receives
   `{ name, email, subject, message, source, submittedAt }` as JSON.

If nothing is configured, development logs messages to the server console. In production, the form shows a friendly
error that points visitors to your email address.

The built-in rate limiter keeps its counts in memory on each server instance. If you run several instances, use a
shared store such as Redis.

## Deployment

Set `NEXT_PUBLIC_SITE_URL` to your production domain. It's used for canonical URLs, the sitemap, and Open Graph tags.
Deploy to Vercel, Azure Static Web Apps or App Service, or any Node.js host with `npm run build && npm start`.

## Project structure

```
src/
  app/            # layout, page, server action, SEO routes (sitemap, robots, OG image, icon)
  components/
    layout/       # Navbar, Footer, ThemeToggle, BackToTop, Providers
    sections/     # Hero, About, Skills, Experience, Projects, Services, Approach, Contact
    ui/           # Section, Reveal, Tag, SocialLinks, ArchitectureDiagram, button styles
  data/           # all editable content
  lib/            # validation, mail transport, theme script, utils
scripts/          # resume PDF generator
```
