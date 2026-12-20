import { archive } from './archive.js'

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
// metrics  dir: 'up' | 'down'. These are goals. Report numbers in outcome.results only.
// mockups  coded, illustrative recreations with dummy data (kind: map | dashboard | table | phone |
//          landing | sale | records | regions | form | profile | system). Wrap two in
//          { pair: [a, b] } to show them side by side. For a screenshot, add
//          { image: 'screens/your-file.jpg', caption: '…' } and put the file in public/img/screens/.

export const cases = {
  ...Object.fromEntries(archive.map(p => [p.slug, p.detail])),
  inclusive: {
    variant: 'split',
    brand: '#B4526A',
    duration: 'Feb 2025 – now',
    business: {
      problem:
        'Before a clinical trial can start, a study team has to find participants, choose sites, plan the budget and prepare documents. At most sponsors that work is spread across spreadsheets, email and separate tools. Inclusive exists to bring it into one product, but each of its modules had grown its own way of working, which made it slow to sell, slow to learn and slow to extend.',
      opportunity: 'Make Inclusive feel like one product, so study teams adopt more of it and R.grid can ship new modules faster.',
      metrics: [
        { label: 'Shorten the time to shortlist sites', dir: 'down' },
        { label: 'Help clients adopt more modules', dir: 'up' },
        { label: 'Reduce build time for new modules', dir: 'down' },
      ],
    },
    role: {
      title: 'Design team lead',
      summary: 'I lead the redesign of existing pre-trial workflows and design new modules. My work also covers the R.grid website UI.',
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
      { kind: 'map', caption: 'Site feasibility: pins with zoom-level labels and a selection card',
        decision: 'Assess a site without losing the map',
        rationale: 'Feasibility leads used to switch between a map and a table to assess one site. I made labels respond to zoom level so nearby pins stay distinct. Selecting a pin opens the site details in context.',
      },
      { kind: 'table', caption: 'Shared table, filters and detail drawer used across modules',
        decision: 'Carry one pattern across pre-trial tasks',
        rationale: 'I mapped the workflows with input from product and clinical reviews. A study manager who learns to filter a table and open a detail drawer can use the same steps in the next module.',
      },
    ],
    gallery: [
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
      opportunity: 'Give reviewers a direct path from a quality indicator to the underlying activity record.',
      metrics: [
        { label: 'Answer audit questions faster', dir: 'down' },
        { label: 'Reduce data entry queries at sites', dir: 'down' },
        { label: 'Share components across modules', dir: 'up' },
      ],
    },
    role: {
      title: 'Design team lead',
      summary: 'I redesign existing modules and design new ones for clinical operations and quality management. I keep those workflows consistent with Inclusive.',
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
      leadsTo: 'Quality teams had to reconstruct events from logs while site staff navigated inconsistent workflows.',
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
      { kind: 'dashboard', caption: 'Access control: KPIs, trend and investigative filters',
        decision: 'Start an audit with a question',
        rationale: 'Quality managers used to scan raw access logs. I put key indicators and trends above the activity records so reviewers can spot a change, then filter the log to investigate it.',
      },
      { kind: 'table', caption: 'Site profiles: physicians and staff in one place',
        decision: 'Keep the site team together',
        rationale: 'I brought physicians and staff into a single site profile. I mapped each module’s compliance requirements separately while keeping account settings, notifications and help consistent across TrialEngine and Inclusive.',
      },
    ],
    gallery: [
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
        { label: 'Reduce training administration', dir: 'down' },
        { label: 'Improve assessment accuracy', dir: 'up' },
        { label: 'Produce progress reports faster', dir: 'down' },
      ],
    },
    role: {
      title: 'Sole product designer',
      summary: 'I was the project’s sole designer at SeeNergy Digital. I took the system from the first workflow maps through to the final interface and shared components.',
      did: [
        'I mapped how a course runs from planning to sign-off with training staff.',
        'I designed how training staff schedule sessions, assign trainees to groups and record assessments.',
        'I designed separate views for instructors and training officers, plus tools for administrators to manage roles and permissions.',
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
      { kind: 'records', caption: 'Course view: trainees, attendance and progress',
        decision: 'Follow the instructor’s working day',
        rationale: 'I mapped the course from planning to sign-off with training staff. Instructors can start with their course roster, check attendance and enter assessments against the same trainee record.',
      },
      { kind: 'dashboard', caption: 'Training officer overview',
        decision: 'Give officers a wider view',
        rationale: 'An instructor needs to update one course. A training officer needs to compare progress across courses. I designed separate views for those tasks and defined what administrators could see using the same component set.',
      },
    ],
    gallery: [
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
        { label: 'Answer regional questions faster', dir: 'down' },
        { label: 'Reduce manual reporting', dir: 'down' },
        { label: 'Give decision makers direct access to data', dir: 'up' },
      ],
    },
    role: {
      title: 'Sole product designer',
      summary: 'I was the sole designer at SeeNergy Digital on this project. I designed the dashboard from scratch, from the navigation to the individual charts.',
      did: [
        'I collected the recurring questions analysts and leaders ask and built the dashboard around them.',
        'I designed the indicator views, filters and region comparisons.',
        'I paired the national score with a note explaining that a higher score means worse food security.',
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
      leadsTo: 'By the time a report reached decision makers, it could be too old to guide regional priorities.',
    },
    outcome: {
      summary: 'The design gives analysts a national overview, a state tracker and a dedicated comparison tool.',
      results: [
        { label: 'State comparisons' },
        { label: 'National trends' },
        { label: 'Indicator definitions' },
      ],
      shipped: ['Indicator views', 'Region comparison', 'Filters', 'Trend views'],
    },
    mockups: [
      { kind: 'regions', caption: 'Region comparison with change since last period',
        decision: 'Compare states on the same terms',
        rationale: 'Analysts previously combined spreadsheets to answer recurring questions. I organised the view around the indicator, region and period so they can compare places and see the change since the previous period.',
      },
      { kind: 'dashboard', caption: 'Indicator overview',
        decision: 'Explain what the national score means',
        rationale: 'A score out of 100 can look like a grade. I put “higher = worse” beside the score to make its direction clear. Below it, separate charts show how supply compares with demand and how the daily cost of a healthy diet changes over time.',
      },
    ],
    gallery: [
      { pair: [{ kind: 'profile', caption: 'Region detail with recent changes' }, { kind: 'form', caption: 'Build a comparison' }] },
      { kind: 'system', caption: 'Indicator components and colour scale' },
    ],
  },

  routewatche: {
    variant: 'poster',
    brand: '#2E007F',
    duration: 'Apr 2022 – Aug 2023',
    business: {
      problem:
        'RouteWatche needed to launch a real-time safety and logistics product that both drivers and operations teams would trust. Drivers needed immediate access to help while operators monitored many journeys.',
      opportunity: 'Launch on iOS, Android and web with an experience simple enough to win early users and keep them.',
      metrics: [
        { label: 'Retain early users', dir: 'up' },
        { label: 'Reduce the time to raise an alert', dir: 'down' },
        { label: 'Launch on iOS and Android', dir: 'up' },
      ],
    },
    role: {
      title: 'Sole product designer',
      summary: 'As the sole designer, I worked with the founders and developers from the first wireframes through the iOS and Android launch.',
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
      leadsTo: 'An alert could be missed if drivers had to search for help or operators could not identify the journey.',
    },
    outcome: {
      summary: 'RouteWatche launched on iOS and Android with a web dashboard, built on one shared set of components.',
      results: [
        { value: '2', label: 'Mobile platforms at launch' },
        { label: 'One-tap alert flow' },
        { label: 'App and dashboard on one component set' },
      ],
      shipped: ['iOS app', 'Android app', 'Live tracking dashboard', 'Alert flow'],
    },
    mockups: [
      { kind: 'phone', caption: 'Driver app: live route, status and one-tap alert',
        decision: 'Separate urgent alerts from detailed reports',
        rationale: 'A driver may need help before they can explain what happened. I gave the SOS alert its own path, with confirmation that the message went to an emergency contact. A separate report lets drivers record the type of incident, its location and what happened.',
      },
      { kind: 'dashboard', caption: 'Operations dashboard: all live journeys',
        decision: 'Follow many journeys at once',
        rationale: 'The operations team needs to monitor several drivers and inspect a single journey when something changes. I used one set of components across the dashboard, iOS and Android and worked with developers through launch.',
      },
    ],
    gallery: [
      { pair: [{ kind: 'profile', caption: 'Journey detail with timeline' }, { kind: 'form', caption: 'Plan a new journey' }] },
      { kind: 'system', caption: 'One component set for the apps and dashboard' },
    ],
  },

  rembot: {
    variant: 'poster',
    brand: '#28A3FF',
    duration: '11 weeks · 2024',
    business: {
      title: 'The care challenge',
      problem: 'Carers described how hard it could be to communicate during periods of agitation. A sound alert might draw attention to a change, but it couldn’t tell a carer how to start a conversation.',
      opportunity: 'Use the same app to manage practical routines and bring familiar music and photographs into time spent together.',
      metrics: [
        { label: 'Make reminders easy to check', dir: 'up' },
        { label: 'Reduce distractions during care', dir: 'down' },
        { label: 'Make familiar content easy to find', dir: 'up' },
      ],
    },
    role: {
      title: 'Product designer',
      summary: 'For my master’s project at NTU, I designed and prototyped the carer’s side of the RemBot experience.',
      did: [
        'I mapped the relationship between a carer and a family member living with dementia using personas and journey maps.',
        'I brought sound detection, reminders and activity tracking into a mobile prototype.',
        'I refined the interface after testing with carers and healthcare professionals.',
      ],
    },
    problems: {
      product: ['Sound monitoring raised questions about privacy.', 'Existing assistive tools offered limited support for emotional connection.'],
      user: ['Carers needed to check reminders while looking after someone.', 'A familiar photo or song could help start a conversation, but only if it was easy to find.'],
      leadsTo: 'The design had to make everyday tasks quick while keeping personal memories within reach.',
    },
    mockups: [
      { kind: 'phone', variant: 'daily', caption: 'Daily activity, reminders and sound alerts',
        decision: 'Make a quick check possible',
        rationale: 'Carers and healthcare professionals tested the activity and reminder flows. Their feedback pointed to a need for fewer distractions. I simplified the views so a carer could focus on the next reminder or review a recent activity.',
      },
      { kind: 'phone', variant: 'memories', caption: 'Choosing, adding and organising familiar media',
        decision: 'Start with a familiar song or photograph',
        rationale: 'Carers described how personal media could prompt memories and conversation. I revised the upload and management flows so they could add family photos and music and find them again for a shared activity.',
      },
    ],
    outcome: {
      summary: 'In testing, carers singled out reminders and sound detection as useful for daily routines. They also described how familiar photos and music helped start conversations. These observations came from prototype testing.',
      results: [{ label: 'Tested mobile prototype' }, { label: 'Simplified reminder views' }, { label: 'Revised media uploads' }],
    },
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
        { label: 'Support the fundraising goal', dir: 'up' },
        { label: 'Resolve questions before purchase', dir: 'down' },
        { label: 'Reduce abandoned purchases', dir: 'down' },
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
      leadsTo: 'Inconsistent information could leave buyers unsure about the terms or whether their purchase succeeded.',
    },
    outcome: {
      summary: 'Slingshot’s token sale raised a reported $16M. The website supported the sale by carrying the same terms from the overview through to purchase.',
      results: [
        { value: '$16M', label: 'Reported token sale proceeds' },
        { label: 'One consistent source for every figure' },
        { label: 'Clear confirmation after purchase' },
      ],
      shipped: ['Token sale site', 'Sale details section', 'Purchase steps'],
    },
    mockups: [
      { kind: 'sale', caption: 'Sale page: key figures, progress and purchase',
        decision: 'Give buyers a way to check the terms',
        rationale: 'I audited the prices, dates and allocations across the site. Showing the same figures at each step let buyers check the terms before committing.',
      },
      { kind: 'landing', caption: 'Above the fold: what Slingshot is, before how to buy',
        decision: 'Answer questions in purchase order',
        rationale: 'I put the product explanation first, followed by the sale terms and purchase steps. I walked through the flow with the agency and developers before launch, including the confirmation and claim schedule.',
      },
    ],
    gallery: [
      { pair: [{ kind: 'form', caption: 'Purchase steps' }, { kind: 'profile', caption: 'Purchase confirmation and claim schedule' }] },
      { kind: 'system', caption: 'Sale page components' },
    ],
  },
}

export const getCase = (slug) => cases[slug] || null
