// The five case study templates. Every case study uses the same content structure
// (see the blank below); the template only changes how the page looks.
// Set `variant` on a case in src/cases.js to one of these ids, and `brand` to the project's
// brand colour: the template builds its tints, shades and text colours from that one hex
// (src/lib/brand.js), so every case study is a colour variation of its template.

export const TEMPLATES = {
  split: {
    name: 'Split',
    look: 'Light page. Chapter titles stay pinned on the left while the content scrolls on the right.',
    goodFor: 'Complex B2B products with a lot to explain. Used by Inclusive.',
  },
  dark: {
    name: 'Dark',
    look: 'Night-mode page on a black panel, with the accent colour for highlights.',
    goodFor: 'Technical, data-heavy or high-stakes products. Used by TrialEngine and Nigerian Navy TMS.',
  },
  bento: {
    name: 'Bento',
    look: 'Each chapter is a soft grey panel of tiles, like a dashboard.',
    goodFor: 'Dashboards and analytics products. Used by Food Security Index.',
  },
  poster: {
    name: 'Poster',
    look: 'Huge titles, alternating accent-colour blocks and bold square-edged cards.',
    goodFor: 'Launches, campaigns and consumer apps. Used by Polkadot and RouteWatche.',
  },
  ledger: {
    name: 'Ledger',
    look: 'Ruled lines, monospaced numbers, square corners, like a financial statement.',
    goodFor: 'Fintech, sales and anything with money or numbers at its heart. Used by Slingshot.',
  },
}

export const DEFAULT_TEMPLATE = 'split'
export const templateFor = (variant) => (TEMPLATES[variant] ? variant : DEFAULT_TEMPLATE)

/*
  Blank case study. To add a new one:
  1. Add the project to `projects` in src/content.js (slug, title, client, hero image, accent…).
  2. Copy this object into `cases` in src/cases.js under the same slug and fill it in.
  3. Pick a template for `variant`.

  'your-slug': {
    variant: 'split',                    // split | dark | bento | poster | ledger
    brand: '#1A355E',                    // the project's brand colour
    duration: 'Jan 2026 – Jun 2026',
    business: {
      problem: 'What was wrong for the business, in a short paragraph.',
      opportunity: 'What fixing it would unlock, in one sentence.',
      metrics: [
        { label: 'Metric you set out to move', dir: 'up' },        // dir: 'up' | 'down'
        { label: 'Metric with a real number', dir: 'down', value: '30%' },
      ],
    },
    role: {
      title: 'Your title on the project',
      summary: 'One sentence, first person: what you owned.',
      did: ['I …', 'I …', 'I …'],
      with: ['Product', 'Engineering'],
    },
    problems: {
      product: ['What was wrong in the product', '…'],
      user: ['What was hard for the people using it', '…'],
      leadsTo: 'How those problems added up to the business problem.',
    },
    outcome: {
      summary: 'What changed, in two sentences.',
      results: [{ value: '2x', label: 'Result with a number' }, { label: 'Result without a number' }],
      shipped: ['Feature', 'Feature'],
    },
    mockups: [
      { kind: 'dashboard', caption: 'Coded mockup' },   // map | dashboard | table | phone | landing | sale | records | regions | form | profile | system
      { pair: [{ kind: 'form', caption: '…' }, { kind: 'profile', caption: '…' }] },   // two side by side
      { image: 'screens/your-screen.jpg', caption: 'Real screenshot in public/img/screens/' },
    ],
  },
*/
