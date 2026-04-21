# Iranian Cinema — A 70-Year Psychological & Cultural Analysis

A long-form editorial website covering Iranian cinema from the 1950s Filmfarsi era through the 2020s "Woman, Life, Freedom" rupture. Seven decades of films, archetypes, psychological themes, censorship strategies, and political context — fully responsive, zero dependencies.

## Stack

Static HTML / CSS / vanilla JS. No build step, no framework, no node_modules. Just open `index.html` locally or deploy anywhere.

## Structure

```
.
├── index.html      # All content
├── style.css       # Editorial theme (cream + ink + gold)
├── script.js       # Sticky-nav scroll-spy + fade-ins
├── vercel.json     # Vercel SPA rewrite config
└── README.md
```

## Deploy to Vercel via Git

### 1. Initialize the repo locally

```bash
cd iranian-cinema
git init
git add .
git commit -m "Initial commit"
```

### 2. Create a GitHub repo and push

```bash
# Create an empty repo on github.com first (no README, no .gitignore)
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/iranian-cinema.git
git push -u origin main
```

### 3. Connect to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your GitHub repo
3. Framework preset: **Other** (it's a static site)
4. Build command: leave empty
5. Output directory: leave empty (root)
6. Click Deploy

That's it. Every `git push` to `main` now triggers an auto-deploy. Pull requests get preview URLs automatically.

### Optional: Vercel CLI

If you prefer the terminal:

```bash
npm i -g vercel
vercel        # preview deploy
vercel --prod # production deploy
```

## Local preview

No server needed — just open `index.html` in a browser. Or for a proper localhost:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Customization

- Colors live in CSS custom properties at the top of `style.css` (`--cream`, `--ink`, `--gold`, `--red`)
- Fonts loaded from Google Fonts: Playfair Display (serif display) + IBM Plex Mono + IBM Plex Sans
- Nav scroll-spy thresholds are tunable in `script.js` via `rootMargin`

## Content sources

Hamid Naficy's *A Social History of Iranian Cinema*, Hamid Dabashi's *Masters and Masterpieces of Iranian Cinema*, Encyclopaedia Iranica, Farabi Cinema Foundation archives, published screenplay analyses, and filmmaker interviews.
