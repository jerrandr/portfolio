# Jerry Randriamandimby — Software Developer Portfolio

A responsive developer portfolio built with Next.js, React, TypeScript, and Tailwind CSS.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

## Portfolio content

Personal details, social links, skills, and verified GitHub projects are centralized in
`src/data/portfolio.ts`. Add project entries there and assign each one to an existing
category to include it in the project filters.

## Contact form

The contact form posts to [Formspree](https://formspree.io) when configured. Create a form,
then set:

```
NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/xxxxxxxx
```

locally in `.env.local` and in your deployment environment. The email link remains
available when the form endpoint is not configured.

## Build and lint

```bash
npm run lint
npm run build
```
