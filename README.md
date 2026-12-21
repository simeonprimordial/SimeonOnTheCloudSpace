# Simeon Siaka · portfolio

The source for [simeonprimordial.github.io/SimeonOnTheCloudSpace](https://simeonprimordial.github.io/SimeonOnTheCloudSpace/).

It's a static [Astro](https://astro.build) site. Every page is HTML at build time, so search engines and link previews see the actual words. One small script adds the moving parts: the name marquee, magnetic buttons, a project preview that follows the cursor, the role filter, list and grid views on `/work`, counters, scroll reveals, page transitions, clickable architecture stages, an image lightbox, and the WAT clock in the footer. Switch JavaScript off and everything still reads. Motion calms down if the system asks for reduced motion. The font (Inter Tight) is self-hosted through Fontsource.

## Run it

Node 22 or later.

```bash
npm install
npm run dev       # http://localhost:4321/SimeonOnTheCloudSpace/
npm run build     # writes dist/
npm run preview   # serves dist/ at the same path
```

The site lives under `/SimeonOnTheCloudSpace/` because that's the repo name on GitHub Pages. `site` and `base` are set in `astro.config.mjs`. Internal links go through `url()` in `src/lib/site.ts`.

## Where things are

```
src/content/work/     one .mdx file per case study (file name = URL slug)
src/content.config.ts the fields every case study needs
src/lib/site.ts       name, email, links, description
src/lib/work.ts       ordering, plus the smaller project list on /work
src/pages/            /, /work, /work/<slug>, /about, /cv
src/pages/og/         builds the 1200×630 link-preview image for every page
src/styles/global.css all the styling
public/img/work/      architecture diagrams used in the case studies
public/images/profile.jpg  portrait used on the home and about pages
```

## Add a case study

1. Copy one of the files in `src/content/work/` to `src/content/work/<slug>.mdx`.
2. Fill in the front matter. `result` is the line shown on the home page. `order` decides where it sits.
3. Write the body under `## The problem`, `## The design`, and the sections that follow.
4. Put diagrams in `public/img/work/<slug>/` and use the `Figure` component.
5. `npm run build`.

## Deploying

`.github/workflows/deploy.yml` builds on every push and deploys to GitHub Pages from `main`. Pages has to be set to deploy from GitHub Actions.

## Contact

- Email: [simeonvault@gmail.com](mailto:simeonvault@gmail.com)
- LinkedIn: [simeon-siaka](https://www.linkedin.com/in/simeon-siaka-8a8367312/)
- GitHub: [@simeonprimordial](https://github.com/simeonprimordial)

## License

MIT — see [LICENSE](./LICENSE).
