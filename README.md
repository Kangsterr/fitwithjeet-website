# FitWithJeet website

Marketing site for FitWithJeet, online nutrition and fat loss coaching by Simranjeet Singh.

Built with Next.js (App Router) and Tailwind CSS, deployed on Vercel.

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing content

All text, links and image paths live in `src/content/site.ts`.

- **Hero photo:** put the image at `public/images/hero.jpg` and set `heroImage: "/images/hero.jpg"`.
- **Testimonials, transformations, prices:** marked `PLACEHOLDER` / `TODO` in that file.
- **Email:** set `email` to turn the contact form into a prefilled email. While it is empty, the form opens the booking page.

## Deploy

Import the repository in Vercel (framework preset: Next.js). No environment variables are needed.
