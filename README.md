# eyashsharma.com

Next.js and React, built into plain files.

- `data.ts`: prices, projects, questions, contact, links and reels. Change these here only.
- `app/`: the pages (`page.tsx`) and their styles. `app/site.css` is shared by all pages.
- `components/`: parts used on more than one page, such as the menu and the footer, and the brief form.
- `lib/`: the drawings and the questions of the brief form.
- `public/`: pictures and other files.

`npm install`, then `npm run dev` to see it at http://localhost:3000. `npm run build` makes the site in `out/`.
