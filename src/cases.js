// Case study content, one entry per project slug.
// Structure follows the RemBot case study:
// Overview → Research & discovery → Design process → Testing & review → Outcome → Reflection.
// Every section is optional: leave a field out and that block is not shown.
// Only use numbers you can stand behind; findings and changes are written qualitatively.

export const cases = {
  inclusive: {
    duration: 'Feb 2025 – now',
    category: 'Healthcare · Clinical research',
    overview:
      'Inclusive is the pre-trial half of R.grid. It covers everything a study team does before a clinical trial goes live: finding participants, checking which sites can run the study, planning the budget and keeping documents in order. I lead design across its modules.',
    features: ['Participant sourcing', 'Site feasibility', 'Financial planning', 'Document management', 'Organisation & sign-up', 'Internal admin panel'],
    research: {
      text:
        'I started by sitting in on reviews with the product and clinical teams and walking through how studies are set up today. The work was spread across spreadsheets, email and separate tools, and each Inclusive module had grown its own way of doing things.',
      stats: [
        { value: '24+', label: 'Regulated modules', note: 'across Inclusive and TrialEngine' },
        { value: '4', label: 'Pre-trial areas', note: 'sourcing, feasibility, finance, documents' },
      ],
      findings: [
        { title: 'Every module behaved differently', text: 'Tables, filters and drawers worked one way in sourcing and another in finance, so the product was hard to learn and slow to extend.' },
        { title: 'Site decisions needed map and data together', text: 'Teams compared sites on location and performance at the same time, but had to jump between a map and a table to do it.' },
        { title: 'Regulated data shapes every screen', text: 'Anonymisation, roles and audit needs decide what each person can see, so they had to be designed in from the start.' },
      ],
    },
    process: {
      intro: 'I mapped each flow before drawing screens, then built the shared pieces once so every new module would behave the same way.',
      steps: [
        { title: 'Map the flows', text: 'Walked through each pre-trial task with the product and clinical teams and mapped who does what, in what order.' },
        { title: 'Build shared patterns', text: 'Designed one set of tables, filters, drawers and forms that every module uses, inside the R.grid design system.' },
        { title: 'Redesign site feasibility', text: 'Map pins with zoom-level labels, site classification in the table and a pin selection card, so a site can be judged without leaving the map.' },
        { title: 'Extend to new modules', text: 'Used the same patterns for the organisation module, sign-up flow and the internal admin panel for sales and recruitment.' },
      ],
      figureCaption: 'Site feasibility: map and data in one view',
    },
    testing: {
      text: 'Designs were reviewed with the product and clinical teams against real study workflows, and changed between rounds.',
      who: ['Product team', 'Clinical team', 'Developers'],
      changes: [
        { found: 'Pins were hard to tell apart when zoomed out.', changed: 'Labels now appear as you zoom in, so the map stays readable at every level.' },
        { found: 'Checking a site meant switching between map and table.', changed: 'A pin selection card shows the key site details right on the map.' },
        { found: 'New modules kept reinventing the same controls.', changed: 'Shared components became the default, so new screens start from patterns people already know.' },
      ],
    },
    outcome: {
      text: 'Inclusive now works as one product rather than a set of separate tools.',
      results: ['One set of patterns across the pre-trial modules', 'A feature built for feasibility works the same way in recruitment', 'Faster to design and build new modules on shared components'],
    },
    reflection: {
      challenge: 'Keeping one product feel across modules that each have their own users and rules, without forcing them into the same mould.',
      next: 'Measure how long key tasks take before and after the redesign, so the next round is guided by numbers as well as reviews.',
    },
  },

  trialengine: {
    duration: 'Feb 2025 – now',
    category: 'Healthcare · Clinical research',
    overview:
      'TrialEngine is the in-trial half of R.grid. It runs live clinical trials: electronic data capture, the trial master file, consent, patient-reported outcomes, randomisation, quality management and finance. I design across its modules.',
    features: ['EDC', 'eTMF', 'eConsent', 'eCOA & PRO', 'Randomisation', 'QMS', 'Finance', 'Site profiles'],
    research: {
      text:
        'Once a trial is live, sites, sponsors and monitors work under audit rules and time pressure. I started each module from its compliance requirements, then looked at the daily tasks of the people using it.',
      stats: [{ value: '7', label: 'Core modules', note: 'EDC, eTMF, eConsent, eCOA, randomisation, QMS, finance' }],
      findings: [
        { title: 'Every module has its own rules', text: 'Each one answers to different regulations and different users, but they all need to feel like one product.' },
        { title: 'Logs were hard to investigate', text: 'Access control logs were long lists, which made it slow to spot unusual activity or answer an auditor’s question.' },
        { title: 'Screens must be clear the first time', text: 'Site staff use the system between patients, so there is little room for trial and error.' },
      ],
    },
    process: {
      intro: 'Compliance first, then the daily task, then shared components to keep every module consistent.',
      steps: [
        { title: 'Start from the rules', text: 'Listed the audit and compliance requirements for each module before designing any screens.' },
        { title: 'Design for the daily task', text: 'Worked out what each role needs to do most often and made that the shortest path.' },
        { title: 'Turn logs into a dashboard', text: 'Redesigned the access control logs as a KPI dashboard with investigative filters.' },
        { title: 'Share components', text: 'Tables, drawers and forms built once and reused across modules, the same ones Inclusive uses.' },
      ],
      figureCaption: 'Access control: from log list to KPI dashboard',
    },
    testing: {
      text: 'Each module was reviewed with the product team and developers against its compliance needs before it shipped.',
      who: ['Product team', 'Developers', 'Clinical operations'],
      changes: [
        { found: 'Auditors had to scroll through raw log lists.', changed: 'Headline KPIs and filters let them go straight to the activity that matters.' },
        { found: 'Physicians and site staff kept their details in different places.', changed: 'Site profile tools bring their information together in one place.' },
      ],
    },
    outcome: {
      text: 'TrialEngine’s modules now share one set of screens and components with Inclusive.',
      results: ['Consistent screens across regulated modules', 'Faster investigation of access activity', 'Account, notification and help screens that work the same everywhere'],
    },
    reflection: {
      challenge: 'Designing for strict regulations without letting compliance make every screen heavy.',
      next: 'Run task-based tests with site staff during a live study to see where they still slow down.',
    },
  },

  'nigerian-navy-tms': {
    duration: '2024',
    category: 'Defence · Training',
    overview:
      'A training management system for the Nigerian Navy, built by SeeNergy Digital. Instructors and training staff use it to run courses, track trainees and record assessments in one place. I led the product design from first flows to final screens.',
    features: ['Course management', 'Trainee records', 'Scheduling', 'Assessments', 'Instructor dashboard'],
    research: {
      text:
        'I mapped how training runs today with the people who run it: how courses are planned, how trainees move through them and how assessments are recorded.',
      findings: [
        { title: 'Instructors are not at a desk all day', text: 'Screens had to be quick to read and quick to update between sessions.' },
        { title: 'Records lived in many places', text: 'Course plans, trainee progress and results were kept separately, which made it hard to see the full picture.' },
        { title: 'Assessments drive decisions', text: 'Results decide who moves on, so they had to be easy to record and hard to get wrong.' },
      ],
    },
    process: {
      intro: 'I designed the flows around the decisions instructors make every day.',
      steps: [
        { title: 'Map current training', text: 'Worked through how a course runs from planning to final assessment with training staff.' },
        { title: 'Design the core workflows', text: 'Course, trainee and assessment flows, each built around one main job.' },
        { title: 'Build the screens', text: 'A consistent set of components so every part of the system feels familiar.' },
      ],
      figureCaption: 'Course and trainee workflows',
    },
    outcome: {
      text: 'One place for courses, trainees and assessments, designed around the instructor’s day.',
      results: ['Courses, trainees and assessments in one system', 'Flows built around instructors’ daily decisions'],
    },
    reflection: {
      challenge: 'Designing for a defence setting with strict access rules while keeping the system simple for everyday use.',
      next: 'Spend more time observing training sessions to refine the mobile and on-the-move experience.',
    },
  },

  'food-security-index': {
    duration: '2024',
    category: 'Public sector · Data',
    overview:
      'The Food Security Index is a public-sector dashboard built by SeeNergy Digital. It turns food security data into clear indicators so analysts and decision makers can compare regions and spot change. I led the design.',
    features: ['Indicator views', 'Region comparison', 'Filters', 'Trend tracking'],
    research: {
      text: 'I started from the questions analysts ask every week, rather than from the data that was available.',
      findings: [
        { title: 'The data was there, the answers were not', text: 'Analysts were digging through spreadsheets to answer simple questions about change over time.' },
        { title: 'Comparison matters most', text: 'Most questions were about how one region compares with another, or with last period.' },
        { title: 'Decision makers need the headline', text: 'Senior users wanted to know what needs attention first, not every number.' },
      ],
    },
    process: {
      intro: 'Each view was designed to answer one question well.',
      steps: [
        { title: 'List the questions', text: 'Collected the recurring questions analysts and decision makers ask.' },
        { title: 'One view per question', text: 'Designed indicator views, filters and region comparisons around those questions.' },
        { title: 'Lead with what changed', text: 'Put changes and priorities first, with the detail one click away.' },
      ],
      figureCaption: 'Indicator and region comparison views',
    },
    outcome: {
      text: 'A dashboard built around the questions analysts actually ask.',
      results: ['Regions compared without spreadsheets', 'Changes and priorities visible at a glance'],
    },
    reflection: {
      challenge: 'Showing complex indicators simply without hiding the detail analysts rely on.',
      next: 'Add guided summaries for decision makers who only visit the dashboard occasionally.',
    },
  },

  routewatche: {
    duration: 'Apr 2022 – Aug 2023',
    category: 'Logistics · Safety',
    overview:
      'RouteWatche is a real-time safety and logistics app with live tracking dashboards. I designed it from the first wireframes through to launch on the app stores, working with the developers through the build.',
    features: ['Live tracking', 'Safety alerts', 'Tracking dashboard', 'iOS & Android', 'Web dashboard'],
    research: {
      text: 'Real-time tracking only helps if people can read it at a glance, so I focused on what users need to see in the first few seconds.',
      findings: [
        { title: 'Glanceability first', text: 'Users check the app quickly, often on the move, so the key status has to be obvious.' },
        { title: 'App and dashboard serve different jobs', text: 'Mobile users follow one journey; dashboard users watch many at once.' },
      ],
    },
    process: {
      intro: 'Wireframes first, tested with early users, then a small set of components shared by the app and dashboard.',
      steps: [
        { title: 'Wireframe the core journeys', text: 'Started with low-fidelity flows for tracking and alerts.' },
        { title: 'Test with early users', text: 'Put the wireframes in front of early users and refined them.' },
        { title: 'Shared components', text: 'Built a small component set that kept the app and dashboard consistent.' },
        { title: 'Build and launch', text: 'Worked with the developers through the build to the app store launch.' },
      ],
      figureCaption: 'Live tracking screens',
    },
    outcome: {
      text: 'RouteWatche launched on the app stores.',
      results: ['Launched on iOS and Android', 'App and dashboard on one component set'],
    },
    reflection: {
      challenge: 'Keeping a real-time product calm, when the data underneath is always changing.',
      next: 'Add usage analytics after launch to see which views people rely on most.',
    },
  },

  polkadot: {
    duration: '2024',
    category: 'Web3 · Campaign',
    overview:
      'A campaign site for a Polkadot launch, designed with Omni Agency. A Web3 launch has only a few weeks to explain itself, so the site had to make the campaign simple enough to join in one visit.',
    features: ['Campaign site', 'Participation flow', 'Launch content'],
    research: {
      text: 'I looked at where people drop off when joining a Web3 campaign: jargon, too many steps and unclear rewards.',
      stats: [{ value: '620K', label: 'Users', note: 'from the campaign' }],
      findings: [
        { title: 'Jargon stops people early', text: 'Visitors who are new to Web3 leave when the first screen assumes they know the terms.' },
        { title: 'Every extra step costs people', text: 'Each added step in joining the campaign lost participants.' },
      ],
    },
    process: {
      intro: 'Short cycles with the agency team, building one clear journey.',
      steps: [
        { title: 'Define one journey', text: 'Agreed the single path from landing to taking part.' },
        { title: 'Simplify the steps', text: 'Cut and merged steps until joining took as little effort as possible.' },
        { title: 'Refine before launch', text: 'Tested and refined the journey with the agency team ahead of launch.' },
      ],
      figureCaption: 'Campaign journey',
    },
    outcome: {
      text: 'The campaign drove 620K users.',
      results: ['620K users from the campaign', 'A simpler path to taking part'],
    },
    reflection: {
      challenge: 'Explaining a technical product to a wide audience in a single visit.',
      next: 'Track drop-off step by step during the campaign to improve it while it is live.',
    },
  },

  slingshot: {
    duration: '2024',
    category: 'Web3 · Fintech',
    overview:
      'The site for Slingshot’s token sale, designed with Omni Agency. A token sale asks people to trust a product with their money, so every step had to be clear and every number easy to check.',
    features: ['Token sale site', 'Sale details', 'Participation steps'],
    research: {
      text: 'I listed the questions buyers ask before they commit, and the order they ask them in.',
      stats: [{ value: '$16M', label: 'Token sale', note: 'raised' }],
      findings: [
        { title: 'Trust comes before anything else', text: 'Buyers want to check the details before they look at how to take part.' },
        { title: 'Numbers must be easy to verify', text: 'Prices, allocations and dates had to be clear and consistent everywhere.' },
      ],
    },
    process: {
      intro: 'I answered buyers’ questions in the order they ask them.',
      steps: [
        { title: 'Order the questions', text: 'Mapped what buyers want to know, from “what is this” to “how do I take part”.' },
        { title: 'Design the sale page', text: 'Laid out the sale details and steps to follow that order.' },
        { title: 'Launch with the team', text: 'Worked with the agency and developers through launch.' },
      ],
      figureCaption: 'Token sale page',
    },
    outcome: {
      text: 'The site supported a $16M token sale.',
      results: ['$16M raised in the token sale', 'Sale details and steps easy to follow'],
    },
    reflection: {
      challenge: 'Making a financial product feel trustworthy without burying people in detail.',
      next: 'Add a clear post-purchase journey so buyers know exactly what happens next.',
    },
  },
}

import { extras } from './cases-extra.js'
import { more } from './cases-more.js'

export const getCase = (slug) => {
  const base = cases[slug], ex = extras[slug], mo = more[slug]
  if (!base && !ex && !mo) return null
  const c = { ...(base || {}), ...(ex || {}), ...(mo || {}) }
  if (mo?.moreFindings && c.research) c.research = { ...c.research, findings: [...(c.research.findings || []), ...mo.moreFindings] }
  if (mo?.moreChanges && c.testing) c.testing = { ...c.testing, changes: [...(c.testing.changes || []), ...mo.moreChanges] }
  if (mo?.personaMore && c.personas) c.personas = c.personas.map((p, i) => ({ ...p, ...(mo.personaMore[i] || {}) }))
  if (mo?.thinking && c.journey) c.journey = c.journey.map((j, i) => ({ ...j, thinking: mo.thinking[i] }))
  return c
}
