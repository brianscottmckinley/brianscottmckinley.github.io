# brianscottmckinley.github.io

Portfolio built with Astro. Folder-style design, side tabs.

- `npm install` once, then `npm run dev` and open http://localhost:4321
- Add a project: copy a file in `src/content/projects/`, change the text, save. It appears on the Projects page and gets its own page.
- Put photos in `src/assets/images/` (any size; the build shrinks them).
- Colours and fonts: top of `src/styles/global.css`. Contact info: `src/site.ts`.
- Deploy: push to `main`. In the repo's Settings > Pages, set Source to "GitHub Actions".

- If the sheets look wrong or stale after editing `src/plugins/rehype-sheets.mjs`, delete the `.astro` folder and run again.
