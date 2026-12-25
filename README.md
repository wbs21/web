# Torven Studio website

Static GitHub Pages site for Torven Studio:

- Public URL: `https://www.4ccd.com/`
- Apex redirect: `https://4ccd.com/` redirects to `https://www.4ccd.com/`
- Hosting repository: `git@github.com:wbs21/web.git`
- Publish branch: `main`
- Build step: none

## Pages

- `index.html` - studio homepage and app directory
- `apps/*.html` - six product landing pages
- `support.html` - unified support contact and help links
- `privacy.html` - privacy notice for the website
- `robots.txt` and `sitemap.xml` - crawler discovery files
- `CNAME` - GitHub Pages custom domain configuration

## Local preview

```bash
python3 -m http.server 4173
```

Open `http://127.0.0.1:4173/`.
