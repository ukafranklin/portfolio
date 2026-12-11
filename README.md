# Franklin Uka — portfolio (React + Motion)

Rebuild of the Framer portfolio (strange-card-548181.framer.app) in React, with the animations recreated in [Motion](https://motion.dev), the engine Framer itself uses.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production site in /dist
```

## Edit content

Everything you'd change lives in **`src/content.js`**: headline, projects, case-study text, experience, clients, About page sections, FAQs, email, booking link, social links.

- Images go in `public/img/` and are referenced by file name (e.g. `image: 'inclusive.jpg'`).
- Icons (3D emoji) are in `public/icons/` and referenced by name (e.g. `icon: 'palette'`).
- In the hero headline, `[[words]]` get the yellow highlight chip.
- In the experience statement, the `{word}` in braces is the one the cursors select.
- A project's `palette` (`[{ hex: '#3E2B8F', name: 'Primary' }]`) and `quote` (`{ text, name, role }`) are optional; add them and those sections appear.

## Case studies

Every case study follows the same structure: the business problem and the metrics it set out to move, my role, the product and user problems behind it, the product (mockups or real screens), and the outcome. The content lives in `src/cases.js`.

The look comes from one of five templates, set with `variant`:

| Template | Look | Good for |
| --- | --- | --- |
| `split` | Light, chapter titles pinned on the left | Complex B2B products |
| `dark` | Night-mode panel | Technical, data-heavy or high-stakes products |
| `bento` | Chapters as grey panels of tiles | Dashboards and analytics |
| `poster` | Huge titles, alternating colour blocks | Launches, campaigns, consumer apps |
| `ledger` | Ruled lines, mono numbers, square corners | Fintech and sales |

Each case study also sets `brand`, the project's brand colour as one hex. The template generates its tints, shades and text colours from it, so the same template looks different for each project.

To add a case study, copy the blank in `src/case-templates.js` into `src/cases.js` and pick a template.

## Contact form

The "Start a project" form posts JSON to `VITE_FORM_ENDPOINT` (copy `.env.example` to `.env`, or set it in your host's environment variables). Formspree, Web3Forms and Basin all work. Without it, the form opens an email draft to the address in `content.js`.

## Deploy

- **Vercel:** import the repo, framework "Vite". `vercel.json` already routes every URL to the app.
- **Netlify:** build command `npm run build`, publish folder `dist`. `public/_redirects` handles routing. You can also drag the `dist` folder onto Netlify Drop.

## Animations

| Where | What |
|---|---|
| First load | Dark loader, wordmark letters rise, curtain lifts with a curved edge |
| Between pages | Dark curtain with curved edges sweeps over and away |
| Top bar (island) | Slides in, shows "Updated" then your name; switches to the project, section, client, step or question in view or under the pointer; dots bounce on hover; menu grows out of the bar |
| Hero | Infinite zoom strip: images sit edge to edge, grow toward the right and keep emerging from the left; fast zoom on load, slow drift after, speeds up while scrolling, pauses off screen |
| Hero headline | Lines rise from a mask, highlight chips sweep in with a spring |
| Project tiles | Titles stick to the middle of the screen while the image scrolls past; image zoom on hover |
| Experience | Statement rises word by word; three named cursors pop in, one selects the highlighted word, then they drift away; rows stagger in |
| Clients | Tiles cascade in; hovering a name swaps the big card (colour crossfade, wordmark slide), shows "View case" and updates the top bar |
| Contact | Headline word reveal, intro-call length rolls up like an odometer, live local clock |
| Footer | Big wordmark fades up as you reach it; letters jump on hover |
| Work page | Letters rise; filter and Grid/List pills slide between options; cards re-flow when filtering or switching layout |
| About page | Count-ups, image frame opens as you scroll, statement words brighten with scroll, process steps auto-advance with ticking checks, animated FAQ |
| Case study | Parallax images that unmask on entry, sticky story accordion, KPI count-up with filling bars, palette stagger, next-project hover |
| Everywhere | Soft blur-and-rise reveals, custom cursor (desktop), progressive blur along the bottom of the screen |

Everything respects the "reduce motion" system setting.

`npm run build:preview` makes a self-contained preview (relative paths, in-memory navigation) in `/dist-preview`; that's what the shared preview link uses.
