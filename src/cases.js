// Case studies. Every page follows the same four priorities:
//   1. business   the business problem or opportunity, and the metrics the work set out to move
//   2. role       what I did, in first person
//   3. problems   product problems and user problems, and how they led to the business problem
//   4. outcome    what happened
// …then product visuals (mockups / screens).
//
// brand    the project's brand colour (one hex). The template builds tints, shades and
//          text colours from it, so each case study is a colour variation of its template.
// variant  picks the page template. Five are available (see src/case-templates.js):
//            split | dark | bento | poster | ledger
// metrics  dir: 'up' | 'down'. Add `value` only for numbers you can stand behind.
// mockups  coded, illustrative recreations with dummy data (kind: map | dashboard | table | phone |
//          landing | sale | records | regions | form | profile | system). Wrap two in
//          { pair: [a, b] } to show them side by side. To use a real screenshot instead, add
//          { image: 'screens/your-file.jpg', caption: '…' } and put the file in public/img/screens/.

export const cases = {
  inclusive: {
    variant: 'split',
    brand: '#B4526A',
    duration: 'Feb 2025 – now',
    business: {
      problem:
        'Before a clinical trial can start, a study team has to find participants, choose sites, plan the budget and prepare documents. At most sponsors that work is spread across spreadsheets, email and separate tools. Inclusive exists to bring it into one product, but each of its modules had grown its own way of working, which made it slow to sell, slow to learn and slow to extend.',
      opportunity: 'Make Inclusive feel like one product, so study teams adopt more of it and R.grid can ship new modules faster.',
      metrics: [
        { label: 'Time to shortlist trial sites', dir: 'down' },
        { label: 'Modules adopted per client', dir: 'up' },
        { label: 'Design and build time per new module', dir: 'down' },
      ],
    },
    role: {
      title: 'Design team lead',
      summary: 'I lead design across Inclusive. I set the direction for the pre-trial modules and own the shared patterns they are built on.',
      did: [
        'I audited every table, filter, drawer and form across the modules and merged them into one shared set.',
        'I redesigned site feasibility: map pins with zoom-level labels, site classification in the table and a pin selection card.',
        'I designed the organisation module, the sign-up flow and the internal admin panel for sales and recruitment.',
        'I run design reviews with product and clinical stakeholders and hand off to developers.',
      ],
      with: ['Product', 'Clinical team', 'Engineering'],
    },
    problems: {
      product: [
        'Each module used different tables, filters and drawers for the same jobs.',
        'Site feasibility split the map and the site data into separate views.',
        'Sales and recruitment tracked organisations outside the product.',
      ],
      user: [
        'Study managers had to relearn the product in every module.',
        'Feasibility leads jumped between map and table to judge a single site.',
        'At low zoom, map pins overlapped and became unreadable.',
      ],
      leadsTo: 'Slower site decisions and a product that felt like several tools, which held back adoption and made every new module expensive to build.',
    },
    outcome: {
      summary: 'Inclusive now works as one product. Site feasibility lets a team judge a site without leaving the map, and new modules start from patterns users already know.',
      results: [
        { label: 'Pre-trial modules on one shared pattern set' },
        { label: 'Site judged from the map in a single view' },
        { label: 'Internal teams on one organisation record' },
      ],
      shipped: ['Site feasibility redesign', 'Organisation module', 'Sign-up flow', 'Internal admin panel', 'Shared components'],
    },
    mockups: [
      { kind: 'map', caption: 'Site feasibility: pins with zoom-level labels and a selection card' },
      { kind: 'table', caption: 'Shared table, filters and detail drawer used across modules' },
      { pair: [{ kind: 'form', caption: 'Organisation sign-up flow' }, { kind: 'profile', caption: 'Organisation record in the admin panel' }] },
      { kind: 'system', caption: 'Shared components behind every module' },
    ],
  },

  trialengine: {
    variant: 'dark',
    brand: '#1A355E',
    duration: 'Feb 2025 – now',
    business: {
      problem:
        'TrialEngine runs live clinical trials across seven regulated modules. Sponsors buy it on the promise of being inspection-ready, but quality teams struggled to answer audit questions quickly, and site staff faced a different layout in every module.',
      opportunity: 'Turn compliance from a cost into a selling point: faster audits, fewer data-entry errors and one consistent product across modules.',
      metrics: [
        { label: 'Time to answer an audit question', dir: 'down' },
        { label: 'Data-entry queries raised at sites', dir: 'down' },
        { label: 'Modules on shared components', dir: 'up', value: '7' },
      ],
    },
    role: {
      title: 'Design team lead',
      summary: 'I design across the TrialEngine modules, including QMS, and keep them consistent with Inclusive.',
      did: [
        'I redesigned the access control logs as a KPI dashboard with investigative filters.',
        'I designed the site profile tools that bring physician and staff details together.',
        'I standardised account, notification and help screens across every module.',
        'I map each module’s compliance requirements before I design its screens.',
      ],
      with: ['Product', 'Engineering', 'Clinical operations'],
    },
    problems: {
      product: [
        'Access control logs were long raw lists with no summary or filters.',
        'Each module had its own forms, notifications and help.',
        'Physician and staff details lived in several places.',
      ],
      user: [
        'Quality managers scrolled for hours to answer one auditor question.',
        'Site coordinators, working between patients, met unfamiliar screens in each module.',
        'Monitors could not see at a glance what needed action.',
      ],
      leadsTo: 'Slow audits and avoidable data errors: exactly what sponsors pay TrialEngine to prevent.',
    },
    outcome: {
      summary: 'Quality teams can now start an investigation from headline KPIs and filter straight to the activity that matters, and every module shares the same screens and components.',
      results: [
        { label: 'Audit questions start from KPIs, not raw logs' },
        { label: 'One set of account, notification and help screens' },
        { label: 'Site details in a single profile' },
      ],
      shipped: ['Access control KPI dashboard', 'Investigative filters', 'Site profile tools', 'Account & notifications', 'Help screens'],
    },
    mockups: [
      { kind: 'dashboard', caption: 'Access control: KPIs, trend and investigative filters' },
      { kind: 'table', caption: 'Site profiles: physicians and staff in one place' },
      { pair: [{ kind: 'profile', caption: 'Site profile with activity history' }, { kind: 'form', caption: 'Notification settings, the same in every module' }] },
      { kind: 'system', caption: 'Components shared by TrialEngine and Inclusive' },
    ],
  },

  'nigerian-navy-tms': {
    variant: 'dark',
    brand: '#0B3D91',
    duration: '2024',
    business: {
      problem:
        'The Nigerian Navy trains personnel across many courses, but plans, attendance and results were kept in separate records. Leadership had no reliable, current view of who was trained, who was on track and who needed attention.',
      opportunity: 'Give the Navy one training system, so readiness can be reported with confidence and instructors spend less time on paperwork.',
      metrics: [
        { label: 'Time spent on training admin', dir: 'down' },
        { label: 'Accuracy of assessment records', dir: 'up' },
        { label: 'Time to produce a progress report', dir: 'down' },
      ],
    },
    role: {
      title: 'Lead product designer',
      summary: 'I led the product design of the training management system at SeeNergy Digital, from first flows to final screens.',
      did: [
        'I mapped how a course runs from planning to sign-off with training staff.',
        'I designed the course, trainee and assessment workflows.',
        'I defined the role-based views for instructors, training officers and admins.',
        'I built the component set the whole system uses.',
      ],
      with: ['Training staff', 'Engineering', 'SeeNergy leadership'],
    },
    problems: {
      product: [
        'No single record joined a trainee’s courses, attendance and results.',
        'Assessments were recorded in free-form documents.',
        'Reports were assembled by hand from several sources.',
      ],
      user: [
        'Instructors teach away from a desk and update records late.',
        'Training officers could not see progress across courses.',
        'Results were easy to mis-enter and hard to check.',
      ],
      leadsTo: 'An unreliable picture of training readiness, and hours of admin that took instructors away from teaching.',
    },
    outcome: {
      summary: 'Courses, trainees and assessments now live in one system, designed around the instructor’s day, with role-based views for officers who need the overview.',
      results: [
        { label: 'One record per trainee' },
        { label: 'Guided assessment entry' },
        { label: 'Progress across courses in one view' },
      ],
      shipped: ['Course management', 'Trainee records', 'Assessment workflow', 'Instructor dashboard'],
    },
    mockups: [
      { kind: 'records', caption: 'Course view: trainees, attendance and progress' },
      { kind: 'dashboard', caption: 'Training officer overview' },
      { pair: [{ kind: 'form', caption: 'Guided assessment entry' }, { kind: 'profile', caption: 'Trainee record' }] },
      { kind: 'system', caption: 'Component set used across the system' },
    ],
  },

  'food-security-index': {
    variant: 'bento',
    brand: '#2E7D4F',
    duration: '2024',
    business: {
      problem:
        'Government analysts track food security indicators across regions, but the data lived in spreadsheets and static reports. Decision makers got answers late, and reports were out of date soon after they were shared.',
      opportunity: 'A live index that shows what changed and where, so resources reach the right regions sooner.',
      metrics: [
        { label: 'Time to answer a regional question', dir: 'down' },
        { label: 'Reports built by hand each week', dir: 'down' },
        { label: 'Decision makers using the data directly', dir: 'up' },
      ],
    },
    role: {
      title: 'Lead product designer',
      summary: 'I led the design of the Food Security Index dashboard at SeeNergy Digital.',
      did: [
        'I collected the recurring questions analysts and leaders ask and built the dashboard around them.',
        'I designed the indicator views, filters and region comparisons.',
        'I designed a headline layer for decision makers, with detail one click away.',
      ],
      with: ['Data analysts', 'Engineering', 'Public-sector stakeholders'],
    },
    problems: {
      product: [
        'Indicators were scattered across files with no shared structure.',
        'There was no way to compare regions or periods side by side.',
        'Reports were static and went stale quickly.',
      ],
      user: [
        'Analysts merged spreadsheets to answer simple questions.',
        'Decision makers waded through detail to find what mattered.',
        'Nobody could tell quickly whether a change was real.',
      ],
      leadsTo: 'Slow, out-of-date answers about where food security was getting worse, and resources arriving late.',
    },
    outcome: {
      summary: 'Analysts compare regions and periods in a few clicks, and decision makers start from what changed instead of a long report.',
      results: [
        { label: 'Regions compared without spreadsheets' },
        { label: 'Changes and priorities shown first' },
        { label: 'One structure for every indicator' },
      ],
      shipped: ['Indicator views', 'Region comparison', 'Filters', 'Trend views'],
    },
    mockups: [
      { kind: 'regions', caption: 'Region comparison with change since last period' },
      { kind: 'dashboard', caption: 'Indicator overview' },
      { pair: [{ kind: 'profile', caption: 'Region detail with recent changes' }, { kind: 'form', caption: 'Build a comparison' }] },
      { kind: 'system', caption: 'Indicator components and colour scale' },
    ],
  },

  routewatche: {
    variant: 'poster',
    brand: '#F05A28',
    duration: 'Apr 2022 – Aug 2023',
    business: {
      problem:
        'RouteWatche needed to launch a real-time safety and logistics product that both drivers and operations teams would trust. Live tracking only has value if people can read it instantly; a confusing app would not survive its first weeks.',
      opportunity: 'Launch on iOS, Android and web with an experience simple enough to win early users and keep them.',
      metrics: [
        { label: 'Early-user retention', dir: 'up' },
        { label: 'Time to raise an alert', dir: 'down' },
        { label: 'Launch on both app stores', dir: 'up', value: '2' },
      ],
    },
    role: {
      title: 'Senior product designer',
      summary: 'I designed RouteWatche end to end, from first wireframes to the app store launch.',
      did: [
        'I wireframed the tracking and alert journeys and tested them with early users.',
        'I designed the iOS and Android apps and the live tracking dashboard.',
        'I built one component set shared by the apps and the dashboard.',
        'I worked with the developers through the build and launch.',
      ],
      with: ['Founders', 'Mobile and web developers'],
    },
    problems: {
      product: [
        'Live data changes constantly, so busy screens become noise.',
        'The app and dashboard serve very different jobs.',
        'Alerts needed to stand out without making everything feel urgent.',
      ],
      user: [
        'Drivers can only glance at the phone for a second.',
        'Operations staff watch many journeys at once.',
        'In an emergency, people need help in one tap.',
      ],
      leadsTo: 'Without a glanceable, calm product, early users would not trust it, and the launch would stall.',
    },
    outcome: {
      summary: 'RouteWatche launched on iOS and Android with a web dashboard, built on one shared set of components.',
      results: [
        { value: '2', label: 'App stores launched' },
        { label: 'One-tap alert flow' },
        { label: 'App and dashboard on one component set' },
      ],
      shipped: ['iOS app', 'Android app', 'Live tracking dashboard', 'Alert flow'],
    },
    mockups: [
      { kind: 'phone', caption: 'Driver app: live route, status and one-tap alert' },
      { kind: 'dashboard', caption: 'Operations dashboard: all live journeys' },
      { pair: [{ kind: 'profile', caption: 'Journey detail with timeline' }, { kind: 'form', caption: 'Plan a new journey' }] },
      { kind: 'system', caption: 'One component set for the apps and dashboard' },
    ],
  },

  polkadot: {
    variant: 'poster',
    brand: '#E6007A',
    duration: '2024',
    business: {
      problem:
        'A Polkadot launch campaign had a few weeks to turn attention into participation. Web3 campaigns lose most visitors between landing and taking part, through jargon, wallet set-up and too many steps.',
      opportunity: 'Turn social traffic into participants, including people who had never joined a Web3 campaign.',
      metrics: [
        { label: 'Users reached by the campaign', dir: 'up', value: '620K' },
        { label: 'Drop-off between landing and joining', dir: 'down' },
        { label: 'Steps to take part', dir: 'down' },
      ],
    },
    role: {
      title: 'UX designer (contract)',
      summary: 'I designed the campaign site’s UX and UI with Omni Agency.',
      did: [
        'I audited similar campaign journeys to find where people drop off.',
        'I cut and merged the steps to take part.',
        'I rewrote the copy in plain language for newcomers.',
        'I designed the site and supported the team through launch.',
      ],
      with: ['Omni Agency team', 'Developers'],
    },
    problems: {
      product: [
        'The joining journey had too many separate steps.',
        'Key terms assumed Web3 knowledge.',
        'There was no clear sense of progress or completion.',
      ],
      user: [
        'Newcomers left at the first unexplained term.',
        'Regular users wanted the steps and reward, fast.',
        'People were unsure whether they had finished.',
      ],
      leadsTo: 'Attention that never turned into participation: the campaign’s main goal.',
    },
    outcome: {
      summary: 'The campaign drove 620K users, with a single, plain-language path from landing to taking part.',
      results: [
        { value: '620K', label: 'Users from the campaign' },
        { label: 'Fewer steps to take part' },
        { label: 'Plain-language journey for newcomers' },
      ],
      shipped: ['Campaign site', 'Participation flow', 'Plain-language content'],
    },
    mockups: [
      { kind: 'landing', caption: 'Campaign landing: one message, one path' },
      { kind: 'phone', variant: 'steps', caption: 'Mobile participation steps with progress' },
      { pair: [{ kind: 'form', caption: 'Plain-language sign-up' }, { kind: 'profile', caption: 'Participation confirmed' }] },
      { kind: 'system', caption: 'Campaign components' },
    ],
  },

  slingshot: {
    variant: 'ledger',
    brand: '#6A4CFF',
    duration: '2024',
    business: {
      problem:
        'Slingshot needed to raise funds through a token sale. Buyers commit real money, so any doubt about the product, the numbers or the steps costs the sale directly.',
      opportunity: 'A sale page that earns trust quickly and makes buying simple on launch day.',
      metrics: [
        { label: 'Raised in the token sale', dir: 'up', value: '$16M' },
        { label: 'Buyer questions before purchase', dir: 'down' },
        { label: 'Failed or abandoned purchases', dir: 'down' },
      ],
    },
    role: {
      title: 'UX designer (contract)',
      summary: 'I designed the token sale site’s UX and UI with Omni Agency.',
      did: [
        'I mapped the questions buyers ask before committing, in the order they ask them.',
        'I structured the page to answer those questions in that order.',
        'I audited every price, date and allocation so each appears the same way everywhere.',
        'I walked the purchase steps with the agency and developers before launch.',
      ],
      with: ['Omni Agency team', 'Developers'],
    },
    problems: {
      product: [
        'Sale figures appeared in different forms in different places.',
        'Purchase steps were not clear ahead of launch.',
        'There was no clear confirmation after buying.',
      ],
      user: [
        'Careful investors wanted to verify every number first.',
        'Early supporters wanted to buy the moment the sale opened.',
        'Buyers worried whether their purchase went through.',
      ],
      leadsTo: 'Doubt at the moment of purchase, which in a token sale means money left on the table.',
    },
    outcome: {
      summary: 'The site supported a $16M token sale, with sale details that are easy to verify and steps that are easy to follow.',
      results: [
        { value: '$16M', label: 'Raised in the token sale' },
        { label: 'One consistent source for every figure' },
        { label: 'Clear confirmation after purchase' },
      ],
      shipped: ['Token sale site', 'Sale details section', 'Purchase steps'],
    },
    mockups: [
      { kind: 'sale', caption: 'Sale page: key figures, progress and purchase' },
      { kind: 'landing', caption: 'Above the fold: what Slingshot is, before how to buy' },
      { pair: [{ kind: 'form', caption: 'Purchase steps' }, { kind: 'profile', caption: 'Purchase confirmation and claim schedule' }] },
      { kind: 'system', caption: 'Sale page components' },
    ],
  },
}

export const getCase = (slug) => cases[slug] || null
