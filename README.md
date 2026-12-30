# milade

Portfolio of milade, a 3D artist, anime editor and motion designer. Built with [Astro](https://astro.build) and deployed to GitHub Pages.

- **Live site:** https://miladeye.github.io/milade/
- **Edit content:** [Open the panel](https://app.pagescms.org/github/miladeye/milade)

[![Edit with Pages CMS](https://pagescms.org/assets/edit-with-pages-cms.svg)](https://app.pagescms.org/github/miladeye/milade)

## Editing with the panel

The panel is hosted by [Pages CMS](https://pagescms.org). Sign in with GitHub and open the `miladeye/milade` repository. From there you can edit page text, projects, cover images and site settings without touching code.

Every save creates a commit on `main`. The GitHub Actions workflow then rebuilds and publishes the site automatically, usually within a minute.

- Page text lives in `src/data`.
- Projects live in `src/data/projects.json`.
- Uploaded images are stored in `public/uploads`.
- Panel fields are described in `.pages.yml`.

## Local development

```bash
npm install
npm run dev
```

## Deploy

Every push to `main` triggers the **Deploy to GitHub Pages** workflow, which builds the site and publishes it to GitHub Pages.
