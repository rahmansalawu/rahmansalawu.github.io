# Abdulrahaman Salawu Personal Brand Site

Static personal blog and productized positioning site for AI go-to-market, technical sales, healthcare growth, and applied AI solutions work.

## Local Preview

Open `index.html` directly in a browser, or serve the folder:

```powershell
python -m http.server 4173
```

Then visit:

```text
http://localhost:4173
```

## Site Structure

- `index.html` — main landing page
- `styles.css` — complete visual system
- `script.js` — navigation and interactive demos
- `demos/` — interactive concept demos
- `blog/` — authority-building blog posts
- `netlify.toml` — Netlify static deploy config
- `vercel.json` — Vercel static deploy config
- `.github/workflows/pages.yml` — GitHub Pages deploy workflow

## Deployment Options

### GitHub Pages

1. Create a GitHub repository.
2. Push the contents of this folder.
3. Enable GitHub Pages using GitHub Actions.
4. The included workflow publishes the static site.

### Netlify

1. Drag this folder into Netlify Drop, or connect the GitHub repository.
2. Build command: leave blank.
3. Publish directory: `.`

### Vercel

1. Import the repository into Vercel.
2. Framework preset: Other.
3. Build command: leave blank.
4. Output directory: `.`

## Next Improvements

- Replace demo concepts with real Loom videos.
- Add a custom domain.
- Add LinkedIn and GitHub links.
- Add real case-study screenshots after sensitive data is removed.
- Add an email capture form through ConvertKit, Beehiiv, Buttondown, or HubSpot.
