# Ahmed Tawfeek, portfolio

A one-page static portfolio site: plain HTML, CSS and JavaScript, with no build step and no dependencies.

```
index.html      page content
style.css       styles (light and dark follow the visitor's system setting)
main.js         experience, skills and training data, plus the animated diagram and the media viewer
assets/         CV PDF, site screenshot, launch film, UML diagrams, favicon, social preview image
```

## Preview locally

```powershell
python -m http.server 5173 --directory D:\ahmed-portfolio
```

Then open http://localhost:5173

## Edit content

- Experience, roadmap tracks and skills are arrays at the top of `main.js`.
- Everything else is plain text in `index.html`.
- To swap the CV, replace `assets/Ahmed-Tawfeek-CV.pdf` and keep the same file name.

## Live site

https://ahmedtawfiikk.github.io, published with GitHub Pages from the `main` branch of `ahmedtawfiikk/ahmedtawfiikk.github.io`. To update the site, commit and push to `main`; it goes live in about a minute.

## Other hosts (free)

**Netlify Drop (fastest):** go to https://app.netlify.com/drop and drag the whole `ahmed-portfolio` folder onto the page. You get a public link right away.

**Vercel:** push this folder to a GitHub repo, then import it at https://vercel.com/new. Choose the "Other" framework preset and leave the build command empty.

**GitHub Pages:** push to a repo, then go to Settings → Pages → Deploy from branch → `main` / root.

If you move to another domain, update `og:url`, `og:image` and the canonical link in `index.html`. LinkedIn and WhatsApp need a full URL to show the preview image.
