# Keni Pathak portfolio

React, TypeScript, Vite and Tailwind CSS.

```
npm install      # first time only
npm run dev      # work on the site locally
npm run build    # create the finished site in dist/
npm run preview  # check the finished site
```

Live site: https://kenipathak.github.io/

To publish changes, run `npm run deploy`. It builds the site and pushes it to the `gh-pages` branch, which GitHub Pages serves. Pushing to `main` saves the code but does not update the live site.

## Where things are

| To change | Edit |
| --- | --- |
| Name, email, GitHub, photo, job details, form address | `src/data/profile.ts` |
| Projects, skills, experience, services | the matching file in `src/data/` |
| Page title and search description | `index.html` |
| Colours and fonts | `tailwind.config.js` |
| Buttons, cards, animations | `src/index.css` |
| Page sections | `src/sections/` |

The downloadable resume is generated from the files in `src/data/`.

Photos and screenshots go in `public/`, and are referenced by file name.

`reference/original.html` is the single-file version this project was rebuilt from. It is not part of the build and can be deleted.
