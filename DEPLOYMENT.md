# Deployment Checklist

## Current State

The site is complete as a static deployable artifact.

Local verified pages:

- `/index.html`
- `/demos/missed-call-recovery.html`
- `/demos/lead-scoring.html`
- `/demos/review-response.html`
- `/blog/clinics-do-not-need-more-ads.html`
- `/blog/best-ai-sellers-understand-workflow.html`
- `/blog/ai-missed-call-recovery-dental.html`

## Recommended Deployment

Use GitHub Pages first. It is free, credible, and easy to connect to a custom domain later.

## What I Need To Deploy Externally

External deployment requires one of these:

1. A GitHub repository URL where this site should be pushed.
2. Permission to create a new GitHub repository under your account.
3. A Netlify or Vercel project/account target.

Because deployment uploads your personal site and contact information to a third-party service, it should be confirmed before I transmit anything externally.

## GitHub Pages Steps

If deploying manually:

1. Create a new repo, for example `abdulrahaman-ai-growth`.
2. Copy the contents of `personal-brand-site` into that repo root.
3. Push to `main`.
4. Go to GitHub repository settings.
5. Open `Pages`.
6. Select `GitHub Actions`.
7. The included workflow deploys the site.

## Netlify Steps

1. Go to Netlify Drop.
2. Drag the `personal-brand-site` folder into the browser.
3. Netlify will publish it immediately.
4. Add a custom domain later.

## Vercel Steps

1. Import the repo into Vercel.
2. Choose framework preset `Other`.
3. Leave build command blank.
4. Output directory is `.`

