// All site copy and data lives here. Edit this file to change the site.
// Images live in /public/img, icons in /public/icons.

export const site = {
  shortName: 'Franklin',
  fullName: 'Franklin Uka',
  role: 'Lead Product Designer',
  city: 'Manchester',
  timezone: 'Europe/London',
  email: 'me@datdesignr.com',
  available: 'Available',
  updated: 'Updated',
  bookingUrl: '', // e.g. https://cal.com/franklin – empty opens the brief form
  // Where the brief form posts (Formspree, Web3Forms, Basin…). Empty = opens an email draft instead.
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || '',
  callMinutes: [15, 30, 45, 60],
  callDefault: 30,
  contactTitle: 'Let’s design for when it really matters.',
  contactText: 'Tell me about your project and what’s needed. I’ll respond within 48 hours.',
  wordmark: 'franklin',
  socials: [
    { label: 'LinkedIn', url: 'https://linkedin.com/in/franklin-uka' },
    { label: 'Behance', url: 'https://www.behance.net/ukafrank' },
  ],
  formNeeds: ['Product design', 'Design system', 'Dashboard', 'Research', 'Not sure yet'],
  formBudgets: ['Under £5k', '£5–10k', '£10–25k', '£25k+'],
  description:
    'Lead product designer in Manchester, UK. I design data-dense software for clinical trials, defence and the public sector, where mistakes are expensive.',
}

export const home = {
  // [[double brackets]] = yellow highlight chip
  heroTitle: ['Lead product designer', 'for [[clinical trials]], [[defence]]', '& other regulated industries.'],
  heroImages: ['hero-1.jpg', 'hero-2.jpg', 'hero-3.jpg', 'hero-4.jpg', 'hero-5.jpg', 'hero-6.jpg', 'hero-7.jpg', 'hero-8.jpg'],
  featured: ['inclusive', 'nigerian-navy-tms', 'food-security-index'],
  projectsCta: 'View all projects',
  // photos that play like a flipbook behind "View all projects" while it's hovered
  viewAllImages: ['hero-4.jpg', 'inclusive-card.jpg', 'inclusive-g3.jpg', 'hero-7.jpg', 'hero-1.jpg', 'polkadot.jpg', 'hero-2.jpg', 'inclusive-g2.jpg', 'navy.jpg', 'trialengine-g2.jpg', 'about-studio.jpg', 'slingshot.jpg', 'hero-5.jpg', 'navy-g1.jpg', 'trialengine-g1.jpg', 'polkadot-g2.jpg', 'routewatche.jpg', 'inclusive-g1.jpg', 'slingshot-g1.jpg', 'polkadot-g1.jpg', 'hero-3.jpg', 'inclusive-g4.jpg', 'slingshot-g2.jpg', 'inclusive.jpg', 'hero-8.jpg', 'fsi.jpg', 'inclusive-hero.jpg', 'routewatche-g2.jpg', 'fsi-g2.jpg', 'fsi-g1.jpg', 'trialengine.jpg', 'routewatche-g1.jpg', 'hero-6.jpg', 'navy-g2.jpg'],
  experienceTitle: 'My Experience',
  experienceNote: 'Different industries, complex systems made clear.',
  // The word in {braces} gets highlighted by the cursors
  experienceIntro: 'Clinicians, naval instructors, analysts, fintech users. {Different} users, same problem. I build the design systems that make complexity clear.',
  cursors: [
    { name: 'Clinician', color: 'yellow', avatar: 'cursor-4.png' },
    { name: 'Instructor', color: 'pink', avatar: 'cursor-2.png' },
    { name: 'Analyst', color: 'lilac', avatar: 'cursor-3.png' },
  ],
  clientsTitle: 'Clients',
  clientsNote: 'Pick a logo to see the job.',
  clientsCardTitle: 'Teams I’ve designed for',
}

const studies = [
  {
    slug: 'inclusive', title: 'Inclusive', client: 'R.grid', kind: 'Clinical trial platform', year: '2025',
    category: 'Healthcare',
    role: 'Design team lead', platform: 'Web app, internal admin panel',
    badge: 'Pre-trial', badgeIcon: 'calendar', icon: 'megaphone', accent: 'lilac', titleColor: '#8fd0d2',
    image: 'inclusive.jpg', hero: 'inclusive-hero.jpg', card: 'inclusive-card.jpg',
    gallery: ['inclusive-g1.jpg', 'inclusive-g2.jpg', 'inclusive-g3.jpg', 'inclusive-g4.jpg'],
    summary: 'Before a trial begins, teams use Inclusive to find participants, assess sites and plan budgets. I brought those workflows into a shared design system.',
    statement: 'Before a trial starts, teams juggle participant sourcing, site feasibility, budgets and documents across a dozen tools. Inclusive puts them in one place.',
    brief: 'R.grid needed one platform for everything that happens before a clinical trial goes live: participant sourcing, site feasibility, financial planning and document management. Each area had grown its own patterns, so the product was hard to learn and slow to extend.',
    whatIDid: ['Led design across the Inclusive modules.', 'Redesigned site feasibility: map pins with zoom-level labels, classification in the table and a pin selection card.', 'Designed the organisation module and sign-up flow, and the internal admin panel for sales and recruitment.'],
    process: 'I worked from reviews with the product and clinical teams, mapped each flow before drawing screens, and built shared tables, filters and drawers so every new module behaves the same way.',
    outcome: 'One set of patterns across the pre-trial modules, so a feature built for feasibility works the same way in recruitment.',
    stats: [
      { value: '24+', label: 'Regulated modules', note: 'across Inclusive and TrialEngine', bar: 90 },
      { value: '4', label: 'Pre-trial areas', note: 'sourcing, feasibility, finance, documents', bar: 60 },
    ],
  },
  {
    slug: 'trialengine', title: 'TrialEngine', client: 'R.grid', kind: 'Clinical trial platform', year: '2025',
    category: 'Healthcare',
    role: 'Design team lead', platform: 'Web app',
    badge: 'In-trial', badgeIcon: 'ribbon', icon: 'document', accent: 'yellow', titleColor: '#2f56d6',
    image: 'trialengine.jpg', hero: 'trialengine-g1.jpg', card: 'trialengine-g1.jpg',
    gallery: ['trialengine-g2.jpg', 'trialengine.jpg'],
    summary: 'TrialEngine supports live studies across seven regulated modules. I redesigned how quality teams investigate access to trial data.',
    statement: 'Once a trial is live, sites, sponsors and monitors work under audit rules and time pressure. Every screen has to be clear the first time.',
    brief: 'TrialEngine runs live clinical trials: data capture, the trial master file, consent, patient-reported outcomes, randomisation, quality management and finance. Each module has its own compliance rules and its own users, and they all need to feel like one product.',
    whatIDid: ['Designed across the TrialEngine modules, including QMS.', 'Redesigned the access control logs as a KPI dashboard with investigative filters.', 'Designed the site profile tools for physicians and staff, plus account, notification and help screens.'],
    process: 'Each module started from the audit and compliance requirements, then the daily tasks of the people using it. Shared components keep tables, drawers and forms consistent across modules.',
    outcome: 'A consistent set of screens across regulated modules, built on the same components as Inclusive.',
    stats: [{ value: '7', label: 'Core modules', note: 'EDC, eTMF, eConsent, eCOA, randomisation, QMS, finance', bar: 70 }],
  },
  {
    slug: 'nigerian-navy-tms', title: 'Nigerian Navy TMS', client: 'SeeNergy Digital', kind: 'Defence training system', year: '2024',
    category: 'Enterprise and public sector',
    role: 'Sole product designer', platform: 'Web app',
    badge: 'Defence', badgeIcon: 'medal', icon: 'book', accent: 'blue', titleColor: '#b5542b',
    image: 'navy.jpg', hero: 'navy-g1.jpg', card: 'navy-g1.jpg', gallery: ['navy-g2.jpg', 'navy.jpg'],
    summary: 'I designed the Nigerian Navy’s training management system from scratch, bringing courses, attendance and assessments together in one record for each trainee.',
    statement: 'Naval instructors manage courses, trainees and assessments. The system had to make that work clear for people who are not at a desk all day.',
    brief: 'SeeNergy Digital was building a training management system for the Nigerian Navy. Instructors and training staff needed to run courses, track trainees and record assessments in one system.',
    whatIDid: ['Owned product design as the sole designer, from initial flows to final screens.', 'Designed the course, trainee and assessment workflows.'],
    process: 'I mapped how training runs today with the people who run it, then designed the flows around the decisions instructors make every day.',
    outcome: 'One place for courses, trainees and assessments, designed around the instructor’s day.',
    stats: [],
  },
  {
    slug: 'food-security-index', title: 'Food Security Index', client: 'SeeNergy Digital', kind: 'Public-sector dashboard', year: '2024',
    category: 'Enterprise and public sector',
    role: 'Sole product designer', platform: 'Web dashboard',
    badge: 'Public sector', badgeIcon: 'map', icon: 'picture', accent: 'pink', titleColor: '#bdf0da',
    image: 'fsi.jpg', hero: 'fsi-g1.jpg', card: 'fsi-g1.jpg', gallery: ['fsi-g2.jpg', 'fsi.jpg'],
    summary: 'As the sole product designer, I designed Nigeria’s Food Security Index from scratch. The dashboard connects national trends with state-level comparisons.',
    statement: 'A national score can hide local differences. Which states need attention, and why?',
    brief: 'Analysts and decision makers needed to compare food security across Nigeria without piecing together spreadsheets and static reports.',
    whatIDid: ['Designed the national overview, state tracker and comparison tool.', 'Designed charts for food supply, demand and the cost of a healthy diet.'],
    process: 'I separated three questions into distinct views. What is happening nationally? What is changing in a particular state? How does it compare with others?',
    outcome: 'The design brings national indicators, state profiles and comparisons together in one dashboard.',
    stats: [],
  },
  {
    slug: 'routewatche', title: 'RouteWatche', client: 'RouteWatche', kind: 'Logistics app', year: '2023',
    category: 'Enterprise and public sector',
    role: 'Sole product designer', platform: 'iOS, Android, web dashboard',
    badge: 'Launched', badgeIcon: 'sparkles', icon: 'pin', accent: 'pink', titleColor: '#ffd5e6',
    image: 'routewatche.jpg', hero: 'routewatche-g1.jpg', card: 'routewatche-g1.jpg', gallery: ['routewatche-g2.jpg', 'routewatche.jpg'],
    summary: 'As RouteWatche’s sole designer, I designed the mobile apps and web dashboard from wireframes through launch. Drivers could share a live journey, alert an emergency contact or report an incident.',
    statement: 'Real-time tracking only helps if people can read it at a glance. RouteWatche had to be calm, fast and clear.',
    brief: 'RouteWatche needed a mobile app and dashboard for real-time safety and logistics tracking, designed from scratch.',
    whatIDid: ['Designed onboarding, live tracking, SOS alerts and incident reporting.', 'Designed the live tracking dashboards.', 'Worked with the developers through the build.'],
    process: 'Wireframes first, tested with early users, then a small set of components that kept the app and dashboard consistent.',
    outcome: 'Launched on the app stores.',
    stats: [],
  },
  {
    slug: 'polkadot', title: 'Polkadot', client: 'Omni Agency', kind: 'Web3 campaign site', year: '2024',
    category: 'Web3',
    role: 'UX designer (contract)', platform: 'Campaign website',
    badge: '620K campaign users', badgeIcon: 'people', icon: 'megaphone', accent: 'lilac', titleColor: '#e4daff',
    image: 'polkadot.jpg', hero: 'polkadot-g1.jpg', card: 'polkadot-g1.jpg', gallery: ['polkadot-g2.jpg', 'polkadot.jpg'],
    summary: 'With Omni Agency, I designed the Polkadot campaign site and the steps visitors followed to join the launch.',
    statement: 'A Web3 launch has a few weeks to explain itself. The site had to make the campaign simple enough to join in one visit.',
    brief: 'Omni Agency ran a launch campaign for Polkadot and needed a campaign site that explained it clearly and got people taking part.',
    whatIDid: ['Designed the campaign site UX and UI.', 'Simplified the steps to take part.', 'Worked with the agency team through launch.'],
    process: 'Short cycles with the agency team: one clear journey, tested and refined before launch.',
    outcome: 'The campaign drove 620K users.',
    stats: [{ value: '620K', label: 'Users', note: 'from the campaign', bar: 100 }],
  },
  {
    slug: 'slingshot', title: 'Slingshot', client: 'Omni Agency', kind: 'Token sale site', year: '2024',
    category: 'Web3',
    role: 'UX designer (contract)', platform: 'Website',
    badge: '$16M token sale', badgeIcon: 'trophy', icon: 'tag', accent: 'yellow', titleColor: '#fff0af',
    image: 'slingshot.jpg', hero: 'slingshot-g1.jpg', card: 'slingshot-g1.jpg', gallery: ['slingshot-g2.jpg', 'slingshot.jpg'],
    summary: 'With Omni Agency, I designed the Slingshot token sale website, from the product explanation to purchase confirmation.',
    statement: 'A token sale asks people to trust a product with their money. Every step had to be clear and every number easy to check.',
    brief: 'Omni Agency needed a site for Slingshot’s token sale that explained the sale clearly and made taking part straightforward.',
    whatIDid: ['Designed the token sale site UX and UI.', 'Made the sale details and steps easy to follow.', 'Worked with the agency and developers to launch.'],
    process: 'I focused on the questions buyers ask before they commit, and answered them in the order they ask them.',
    outcome: 'Supported a $16M token sale.',
    stats: [{ value: '$16M', label: 'Token sale', note: 'raised', bar: 100 }],
  },
]

// image: photo shown behind the row on hover
export const experience = [
  { company: 'Research Grid', image: 'inclusive-hero.jpg', role: 'Design Team Lead', dates: 'Feb 2025 - Now', text: 'Redesigning existing modules, designing new ones and shaping the R.grid website. My work spans 24+ regulated modules across Inclusive and TrialEngine.' },
  { company: 'SeeNergy Digital', image: 'navy-g1.jpg', role: 'Lead Product Designer', dates: 'Sep 2023 - Feb 2025', text: 'Led design for public-sector and enterprise products: the Nigerian Navy training system, the Food Security Index and AgriTrade.' },
  { company: 'Omni Agency', image: 'polkadot.jpg', role: 'UX Designer · Contract', dates: 'Apr 2023 - Oct 2025', text: 'Campaign sites for Web3 launches: Polkadot’s campaign that drove 620K users, Slingshot’s $16M token sale and PIP’s 510K gamers.' },
  { company: 'DVerse', image: 'slingshot-g1.jpg', role: 'UX Designer · Contract', dates: 'Dec 2024 - Feb 2025', text: 'Web3 products like Skynet, SPARQ and BasedVC: wallets, tokens and dashboards made clear for non-technical users.' },
  { company: 'RouteWatche', image: 'routewatche.jpg', role: 'Senior Product Designer', dates: 'Apr 2022 - Aug 2023', text: 'A real-time safety and logistics app with live tracking dashboards, taken from first wireframes to launch on the app stores.' },
]

// Tiles show the logo (public/img/logos). These are placeholder logos from the Framer template: swap in each client's real logo.
// label = text on the card's link (defaults to the project title).
// name, label, kind, year, linked project slug, accent, icon, optional logo file in /public/img
export const clients = [
  { name: 'R.grid', label: 'R.grid', kind: 'Clinical trial platforms', year: '2025', project: 'inclusive', accent: 'lilac', icon: 'megaphone', logo: 'logos/logo-01.png' },
  { name: 'SeeNergy Digital', label: 'Food Security Index', kind: 'Public-sector dashboard', year: '2024', project: 'food-security-index', accent: 'pink', icon: 'picture', logo: 'logos/logo-02.png' },
  { name: 'Nigerian Navy', label: 'Training system', kind: 'Training management system', year: '2024', project: 'nigerian-navy-tms', accent: 'blue', icon: 'book', logo: 'logos/logo-03.png' },
  { name: 'DVerse', label: '', kind: 'Web3 products', year: '2024–25', project: '', accent: 'green', icon: 'laptop', logo: 'logos/logo-04.png' },
  { name: 'SBS', label: '', kind: 'Product design', year: '', project: '', accent: 'green', icon: 'pencil', logo: 'logos/logo-05.png' },
  { name: 'Polkadot', label: '', kind: 'Web3 campaign site', year: '2024', project: 'polkadot', accent: 'lilac', icon: 'megaphone', logo: 'logos/logo-06.png' },
  { name: 'Slingshot', label: '', kind: 'Token sale site', year: '2024', project: 'slingshot', accent: 'yellow', icon: 'tag', logo: 'logos/logo-07.png' },
  { name: 'PIP', label: '', kind: 'Web3 gaming launch', year: '', project: '', accent: 'pink', icon: 'gift', logo: 'logos/logo-08.png' },
  { name: 'Skynet', label: '', kind: 'Web3 product', year: '', project: '', accent: 'blue', icon: 'laptop', logo: 'logos/logo-09.png' },
  { name: 'SPARQ', label: '', kind: 'Web3 product', year: '', project: '', accent: 'lilac', icon: 'sparkles', logo: 'logos/logo-10.png' },
  { name: 'BasedVC', label: '', kind: 'Web3 product', year: '', project: '', accent: 'green', icon: 'sprout', logo: 'logos/logo-11.png' },
  { name: 'RouteWatche', label: '', kind: 'Logistics app', year: '2023', project: 'routewatche', accent: 'pink', icon: 'pin', logo: 'logos/logo-12.png' },
]

export const about = {
  heroTitle: 'A product designer for software where mistakes are expensive.',
  heroIntro: 'I’m Franklin, a lead product designer in Manchester. For 5+ years I’ve designed data-heavy tools for clinical trials, defence, the public sector and Web3.',
  stats: [
    { label: 'Designing since', value: '5+', unit: 'yrs', icon: 'pin', accent: 'lilac', foot: 'Franklin Uka, Lead Product Designer' },
    { label: 'Teams I’ve designed for', value: '12', icon: 'tag', accent: 'yellow', names: ['R.grid', 'SeeNergy', 'Omni', 'DVerse', 'RouteWatche'] },
    { label: 'Industries', value: '5', icon: 'trophy', accent: 'pink', tags: ['Clinical trials', 'Defence', 'Public sector', 'Web3', 'Logistics'] },
  ],
  image: 'about-studio.jpg',
  imageCaption: 'Where the work happens',
  // {1} {2} {3} = small inline images
  statement: 'Most of my work is for teams with complex, regulated products: a clinical trial platform {1}, a naval training system {2}, a national food-security dashboard {3}. They arrive with good data and screens that haven’t caught up yet.',
  statementImages: ['inclusive-hero.jpg', 'navy.jpg', 'fsi.jpg'],
  statementSide: 'I start with the one decision people need to make, then design everything around it: the flows, the tables, the dashboards and the system that keeps them consistent.',
  servicesTitle: 'What I do',
  servicesNote: 'One designer from the first workshop\nto the last handoff.',
  services: [
    { title: 'Product design', text: 'End-to-end flows for complex tools, from the first map to shipped screens.', accent: 'yellow', icon: 'palette', items: [['Flows and journeys', 'map'], ['Wireframes', 'ruler'], ['High-fidelity UI', 'sparkles']], project: 'inclusive' },
    { title: 'Design systems', text: 'Components, tokens and rules a team can build with long after the handoff.', accent: 'pink', icon: 'bricks', items: [['Components', 'bricks'], ['Tokens', 'palette'], ['Documentation', 'book']], project: 'trialengine' },
    { title: 'Data and dashboards', text: 'Tables, filters and charts that turn dense data into clear decisions.', accent: 'blue', icon: 'laptop', items: [['Dashboards', 'laptop'], ['Data tables', 'notebook'], ['Charts', 'picture']], project: 'food-security-index' },
    { title: 'Research and workshops', text: 'Time with the people who use the product, so the design fixes the real problem.', accent: 'lilac', icon: 'ear', items: [['Interviews', 'speech'], ['Workshops', 'people'], ['Usability tests', 'pencil']], project: 'nigerian-navy-tms' },
  ],
  processTitle: 'How I work',
  processNote: 'From the first call to shipped, tested screens.',
  process: [
    { title: 'Listen', duration: '1 week', icon: 'ear', accent: 'lilac', items: [['Kick-off call', 'calendar'], ['User interviews', 'people'], ['One problem statement', 'writing']], text: 'A call with you and time with your users. We leave with one sentence the product has to get right.' },
    { title: 'Map', duration: '1–2 weeks', icon: 'ruler', accent: 'yellow', items: [['Flows', 'map'], ['Wireframes', 'ruler'], ['Team review', 'speech']], text: 'The flows and screens on paper first, reviewed with product and engineering before any polish.' },
    { title: 'Design', duration: '2–4 weeks', icon: 'sparkles', accent: 'blue', items: [['Interface', 'sparkles'], ['Components', 'bricks'], ['Prototype', 'laptop']], text: 'High-fidelity screens built from shared components, tested with real users as we go.' },
    { title: 'Ship', duration: 'Ongoing', icon: 'sprout', accent: 'pink', items: [['Handoff', 'document'], ['Build reviews', 'hammer'], ['Iterate', 'sprout']], text: 'Specs developers can build from, reviews during the build and changes based on what we learn.' },
  ],
  processCta: 'Plan a start',
  resultsTitle: 'Results',
  resultsNote: 'Every number links to the project behind it.',
  results: [
    { value: '620K', label: 'Users', context: 'Polkadot campaign site, Omni Agency', year: '2024', project: 'polkadot', icon: 'medal' },
    { value: '$16M', label: 'Token sale', context: 'Slingshot, Omni Agency', year: '2024', project: 'slingshot', icon: 'trophy' },
    { value: '510K', label: 'Gamers', context: 'PIP launch, Omni Agency', year: '', project: '', icon: 'medal-2' },
    { value: '24+', label: 'Regulated modules', context: 'Inclusive and TrialEngine, R.grid', year: '2025', project: 'inclusive', icon: 'ribbon' },
  ],
  faqTitle: 'Questions',
  faqIntro: 'The things people ask me first.\nIf yours is not here, just ask.',
  faqCta: 'Ask me',
  faqs: [
    { q: 'How does a project start?', a: 'With a short call about the product, the people who use it and the constraints. If we are a good fit, I send a written scope with a timeline and price.', icon: 'handshake' },
    { q: 'Do you only work on regulated products?', a: 'Most of my work is in clinical trials, defence and the public sector, but I also design for Web3, fintech and logistics teams. The common thread is complex data that has to be clear.', icon: 'ribbon' },
    { q: 'Do you take on freelance projects?', a: 'Yes, a small number at a time, alongside my lead role. Tell me about the project and the timeline and I will tell you honestly if I can fit it in.', icon: 'calendar' },
    { q: 'What do I get at the end?', a: 'Figma files with components and documented states, the flows behind them, and specs your developers can build from. I can also build front ends in React.', icon: 'document' },
    { q: 'How long does a project take?', a: 'A focused redesign of one area usually takes a few weeks. A whole product or design system takes longer. I will give you a timeline after our first call.', icon: 'hourglass' },
    { q: 'Where are you based?', a: 'Manchester, UK. I work remotely with teams in the UK and abroad.', icon: 'map' },
  ],
}

export const work = {
  title: 'Work',
  intro: 'At Research Grid, I lead design across Inclusive and TrialEngine, spanning 24+ regulated modules.',
}

// Keep the original deep links for each part of the same engagement.
export const getProject = (slug) => studies.find((p) => p.slug === slug)
export const rgrid = {
  slug: 'inclusive',
  image: getProject('inclusive').image,
  accent: getProject('inclusive').accent,
  client: 'Research Grid',
  category: 'Healthcare',
  platform: 'Web apps and website',
  title: 'R.grid',
  kind: 'Clinical trial software',
  year: '2025 – present',
  summary: 'As design team lead at Research Grid, I overhaul existing interfaces, design new modules for Inclusive and TrialEngine, and shape the company website.',
  statement: 'One design system connects pre-trial planning in Inclusive with clinical operations in TrialEngine.',
  sections: ['inclusive', 'trialengine'].map(getProject),
}
export const projects = [rgrid, ...studies.filter(study => !rgrid.sections.includes(study))]
