# Himansh Sharma — Portfolio

Source for [himanshsharma.me](https://himanshsharma.me), a responsive portfolio built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Portfolio sections

- Hero with current role, resume link, social profiles, and four resume-backed impact metrics.
- Four featured projects with coded interface previews.
- Experience, education, hackathons, and certifications.
- One technical-skills section and a contact form.
- Reduced-motion-aware ambient canvas and interface animations.

Resume-backed content is maintained in `src/data/`. Update those modules only from verified resume information.

## Run locally

```sh
npm ci
npm run dev
```

Create a production build with:

```sh
npm run build
```

## Deployment

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds the site on pushes to `main` and publishes `dist/` to the `gh-pages` branch.
