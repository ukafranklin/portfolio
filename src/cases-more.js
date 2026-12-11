// Deeper case study detail, merged into each case by slug (see cases.js).
//   goals        project goals (Overview)
//   methods      research methods: name, what was done, what it produced (Research)
//   moreFindings extra findings appended to research.findings
//   personaMore  extra persona detail, matched by index: bio, needs, tools, comfort (1–5)
//   thinking     journey map "Thinking" row, one per stage
//   principles   design principles (Process)
//   moreChanges  extra testing found → changed pairs
//   shipped      what was delivered (Outcome)
//   learnings    what I learned (Reflection)

export const more = {
  inclusive: {
    goals: [
      { title: 'One product, not a dozen tools', text: 'Bring sourcing, feasibility, finance and documents into a single place with one way of working.' },
      { title: 'Faster, better site decisions', text: 'Let feasibility teams judge a site on location and performance without switching views.' },
      { title: 'Easy to extend', text: 'Give the team patterns that make the next module quicker to design and build.' },
    ],
    methods: [
      { name: 'Stakeholder reviews', detail: 'Regular sessions with the product and clinical teams on how studies are set up today.', output: 'Pain points per module' },
      { name: 'Workflow mapping', detail: 'Mapped each pre-trial task step by step: who does it, with what, and in which order.', output: 'Flow maps for every module' },
      { name: 'UI audit', detail: 'Collected every table, filter, drawer and form across Inclusive and compared them side by side.', output: 'List of patterns to merge' },
      { name: 'Compliance review', detail: 'Walked through role, anonymisation and audit rules with the team before designing.', output: 'Rules each screen must follow' },
    ],
    moreFindings: [
      { title: 'Sales and recruitment worked outside the product', text: 'Internal teams tracked organisations and sign-ups in their own tools, so there was no shared record.' },
    ],
    personaMore: [
      { bio: 'Works for a sponsor or CRO and owns the plan for a new study, from who can take part to when it can start. Juggles several studies at once and reports progress to senior staff.', needs: ['A single status for each study', 'Early warning on budget or site risks'], tools: ['Spreadsheets', 'Email', 'Inclusive'], comfort: 4 },
      { bio: 'Decides which sites are best placed to run a study, weighing patient access, past performance and location. Often needs to justify a shortlist to the study team.', needs: ['Map and data side by side', 'A shortlist that can be shared'], tools: ['Maps', 'Site databases', 'Inclusive'], comfort: 4 },
    ],
    thinking: ['“Where did we write down the criteria?”', '“Is this list even up to date?”', '“Which of these sites can actually deliver?”', '“Do the numbers match the sites we picked?”', '“Have we got everything for go-live?”'],
    principles: [
      { title: 'Same task, same control', text: 'If two modules ask for the same thing, they use the same component.' },
      { title: 'Data next to the decision', text: 'Show the numbers where the choice is made, not on another screen.' },
      { title: 'Compliance by default', text: 'Roles and anonymisation are part of the design, not added after.' },
      { title: 'Calm density', text: 'Dense data is fine if the hierarchy tells you where to look first.' },
    ],
    moreChanges: [
      { found: 'Internal teams had no shared view of organisations.', changed: 'An internal admin panel gives sales and recruitment one record per organisation.' },
    ],
    shipped: ['Site feasibility redesign', 'Organisation module', 'Sign-up flow', 'Internal admin panel', 'Shared table, filter and drawer components'],
    learnings: [
      'An audit of existing patterns is the fastest way to win agreement on a shared system.',
      'In regulated products, designing the rules early saves rework later.',
      'Maps need different labels at different zoom levels; one design rarely fits all.',
    ],
  },

  trialengine: {
    goals: [
      { title: 'Clear the first time', text: 'Make every screen usable without training, for staff working between patient visits.' },
      { title: 'Audit answers in minutes', text: 'Help quality teams investigate access and changes quickly.' },
      { title: 'One product across modules', text: 'Keep seven regulated modules consistent with each other and with Inclusive.' },
    ],
    methods: [
      { name: 'Compliance mapping', detail: 'Listed the audit and regulatory needs for each module before any screens.', output: 'Requirements per module' },
      { name: 'Task analysis', detail: 'Worked out what each role does most often, and how long they have to do it.', output: 'Priority tasks per role' },
      { name: 'Log review', detail: 'Looked at how access control logs were read and what questions auditors ask.', output: 'Dashboard KPIs and filters' },
      { name: 'Component audit', detail: 'Compared tables, forms and drawers across modules and Inclusive.', output: 'Shared component list' },
    ],
    moreFindings: [
      { title: 'Help and notifications were scattered', text: 'Account, notification and help screens differed between modules, adding to the learning curve.' },
    ],
    personaMore: [
      { bio: 'Works at a trial site and enters patient data, often in short gaps between visits. Needs to get it right first time because every change is audited.', needs: ['Clear next actions', 'Forms that behave the same everywhere'], tools: ['TrialEngine', 'Paper notes', 'Email'], comfort: 3 },
      { bio: 'Responsible for keeping the trial inspection-ready. Answers auditors, investigates unusual activity and tracks deviations to closure.', needs: ['Fast investigation tools', 'Evidence that is easy to export'], tools: ['QMS', 'Access logs', 'Spreadsheets'], comfort: 4 },
    ],
    thinking: ['“What am I allowed to see here?”', '“Why does this form look different again?”', '“What actually needs my attention?”', '“This will take hours to find.”'],
    principles: [
      { title: 'Rules first, then the task', text: 'Start from what must be true for compliance, then make the daily job fast.' },
      { title: 'Headline, then detail', text: 'Lead with the numbers that matter and let people drill down.' },
      { title: 'Shared everywhere', text: 'One set of components across TrialEngine and Inclusive.' },
      { title: 'No surprises', text: 'Status, errors and permissions are always visible and plain.' },
    ],
    moreChanges: [
      { found: 'Help and notification screens differed per module.', changed: 'Account, notification and help screens now work the same everywhere.' },
    ],
    shipped: ['Access control KPI dashboard', 'Investigative filters', 'Site profile tools', 'Account and notification screens', 'Help screens'],
    learnings: [
      'A log only becomes useful when it answers a question; KPIs give it a starting point.',
      'Consistency across modules matters more to users than any single clever screen.',
      'Time pressure at sites should shape the design as much as the regulations do.',
    ],
  },

  'nigerian-navy-tms': {
    goals: [
      { title: 'One record per trainee', text: 'Bring courses, progress and results into a single system.' },
      { title: 'Built for the move', text: 'Let instructors update the system quickly between sessions.' },
      { title: 'Reliable assessments', text: 'Make results easy to record and hard to get wrong.' },
    ],
    methods: [
      { name: 'Process mapping', detail: 'Walked through a full course with training staff, from planning to sign-off.', output: 'End-to-end training flow' },
      { name: 'Role mapping', detail: 'Listed what instructors, officers and admins each need to see and do.', output: 'Access and permission model' },
      { name: 'Records review', detail: 'Looked at how course plans, attendance and results were kept.', output: 'Data model for trainees' },
    ],
    moreFindings: [
      { title: 'Officers lacked an overview', text: 'Training officers had no single view of progress across courses, so reports were built by hand.' },
    ],
    personaMore: [
      { bio: 'Delivers courses in classrooms and on board, and assesses trainees as they go. Spends little time at a desk.', needs: ['Today’s sessions at a glance', 'Quick result entry'], tools: ['Paper records', 'Spreadsheets'], comfort: 3 },
      { bio: 'Oversees training across a unit, plans schedules and reports on progress to senior officers.', needs: ['Progress across courses', 'Reports without manual work'], tools: ['Spreadsheets', 'Email'], comfort: 3 },
    ],
    thinking: ['“Which version of the plan is current?”', '“I typed these names last week.”', '“I’ll update it when I get back to a desk.”', '“Did I record that result correctly?”'],
    principles: [
      { title: 'Designed for the day', text: 'Every flow starts from what an instructor does next.' },
      { title: 'Quick in, quick out', text: 'Common updates take a few taps.' },
      { title: 'Secure by role', text: 'People see only what their role needs.' },
    ],
    shipped: ['Course management', 'Trainee records', 'Assessment workflow', 'Instructor dashboard'],
    learnings: [
      'Mapping the real process with the people who run it beats any brief.',
      'Designing for people away from a desk changes priorities on every screen.',
    ],
  },

  'food-security-index': {
    goals: [
      { title: 'Answer real questions', text: 'Build every view around a question analysts actually ask.' },
      { title: 'Show change first', text: 'Lead with what moved, where, and by how much.' },
      { title: 'Serve two audiences', text: 'Depth for analysts, headlines for decision makers.' },
    ],
    methods: [
      { name: 'Question inventory', detail: 'Collected the recurring questions analysts and leaders ask each week.', output: 'Prioritised question list' },
      { name: 'Data review', detail: 'Went through the indicators available and how often they update.', output: 'Indicator structure' },
      { name: 'Report review', detail: 'Looked at existing reports to see what was read and what was skipped.', output: 'What to lead with' },
    ],
    moreFindings: [
      { title: 'Reports went stale fast', text: 'Static reports were out of date soon after they were shared.' },
    ],
    personaMore: [
      { bio: 'Prepares regular updates on food security indicators and answers ad-hoc questions from leadership.', needs: ['Fast comparisons', 'Charts ready to share'], tools: ['Spreadsheets', 'Reports'], comfort: 4 },
      { bio: 'Decides where resources and attention go, and needs a quick, trustworthy picture.', needs: ['Clear priorities', 'Confidence in the data'], tools: ['Briefings', 'Email'], comfort: 2 },
    ],
    thinking: ['“Where’s the latest data for this?”', '“Another merge job.”', '“Is this change real or noise?”', '“Will anyone read past page one?”'],
    principles: [
      { title: 'One view, one question', text: 'Each screen answers a single question well.' },
      { title: 'Change before totals', text: 'Movement matters more than absolute numbers.' },
      { title: 'Detail on demand', text: 'Headlines first, depth one click away.' },
    ],
    shipped: ['Indicator views', 'Region comparison', 'Filters', 'Trend views'],
    learnings: [
      'Starting from questions instead of data keeps dashboards focused.',
      'Different audiences need different entry points into the same data.',
    ],
  },

  routewatche: {
    goals: [
      { title: 'Readable at a glance', text: 'Key status visible in a second, even on the move.' },
      { title: 'Help in one tap', text: 'Make raising an alert fast and unmistakable.' },
      { title: 'One system', text: 'Keep the app and dashboard consistent.' },
    ],
    methods: [
      { name: 'Early-user testing', detail: 'Put wireframes in front of early users and watched them complete journeys.', output: 'Refined core flows' },
      { name: 'Context review', detail: 'Looked at when and where people use the app, often while moving.', output: 'Glanceability rules' },
      { name: 'Dashboard review', detail: 'Explored how operations staff monitor many journeys at once.', output: 'Dashboard layout' },
    ],
    personaMore: [
      { bio: 'Spends the day on the road and checks the app in quick glances.', needs: ['Big, clear status', 'Fast help'], tools: ['Phone', 'Maps'], comfort: 3 },
      { bio: 'Monitors live journeys from the dashboard and responds to problems.', needs: ['Clear priorities', 'All journeys in one view'], tools: ['Dashboard', 'Phone'], comfort: 4 },
    ],
    thinking: ['“Let’s just get going.”', '“Where am I meant to look?”', '“I need help now.”', '“Did it register that I’ve arrived?”'],
    principles: [
      { title: 'One-second rule', text: 'If it can’t be read in a second, simplify it.' },
      { title: 'Calm by default', text: 'Only urgent things get attention-grabbing colour.' },
      { title: 'Shared parts', text: 'App and dashboard use the same components.' },
    ],
    shipped: ['iOS app', 'Android app', 'Live tracking dashboard', 'Alert flow'],
    learnings: [
      'Testing wireframes early saved big changes later in the build.',
      'Real-time products need restraint; not everything changing deserves attention.',
    ],
  },

  polkadot: {
    goals: [
      { title: 'Explain in seconds', text: 'Make the campaign clear on the first screen.' },
      { title: 'Fewer steps', text: 'Cut the path from landing to taking part.' },
      { title: 'Welcome newcomers', text: 'Work for people new to Web3, not just regulars.' },
    ],
    methods: [
      { name: 'Journey audit', detail: 'Walked through similar campaign journeys to find drop-off points.', output: 'Barriers list' },
      { name: 'Content review', detail: 'Checked every line for jargon and rewrote in plain language.', output: 'Plain-language copy' },
      { name: 'Team reviews', detail: 'Short review cycles with the agency team before launch.', output: 'Refined journey' },
    ],
    personaMore: [
      { bio: 'Interested in Web3 but has never joined a campaign before.', needs: ['Plain language', 'Confidence it’s safe'], tools: ['Social media', 'Phone'], comfort: 2 },
      { bio: 'Uses wallets regularly and joins campaigns often.', needs: ['Speed', 'Clear rewards'], tools: ['Wallets', 'dApps'], comfort: 5 },
    ],
    thinking: ['“What is this exactly?”', '“What does that word mean?”', '“Why so many steps?”', '“Did it work?”'],
    principles: [
      { title: 'Plain words', text: 'No term without an explanation.' },
      { title: 'One path', text: 'A single obvious journey from start to finish.' },
      { title: 'Show progress', text: 'People always know how far they are.' },
    ],
    shipped: ['Campaign site', 'Participation flow', 'Plain-language content'],
    learnings: [
      'Removing steps did more for participation than any visual change.',
      'Writing is design: plain language opened the campaign to newcomers.',
    ],
  },

  slingshot: {
    goals: [
      { title: 'Earn trust', text: 'Answer buyers’ doubts before asking them to act.' },
      { title: 'Numbers you can check', text: 'Keep every figure clear and consistent.' },
      { title: 'Smooth purchase', text: 'Make the buying steps simple on launch day.' },
    ],
    methods: [
      { name: 'Question mapping', detail: 'Listed what buyers ask before committing, in order.', output: 'Page structure' },
      { name: 'Figures audit', detail: 'Checked every price, date and allocation for consistency.', output: 'Single source for numbers' },
      { name: 'Launch rehearsal', detail: 'Walked the purchase steps with the agency and developers.', output: 'Launch-ready flow' },
    ],
    personaMore: [
      { bio: 'Researches projects carefully and reads the details before investing.', needs: ['Verifiable figures', 'Clear terms'], tools: ['Docs', 'Wallets'], comfort: 4 },
      { bio: 'Has followed the project for a while and wants to buy as soon as the sale opens.', needs: ['Speed at launch', 'Clear steps'], tools: ['Wallets', 'Community chat'], comfort: 5 },
    ],
    thinking: ['“What am I actually buying?”', '“Where are the terms?”', '“Can I trust this?”', '“Did my purchase go through?”'],
    principles: [
      { title: 'Answer in order', text: 'Follow the sequence of buyers’ questions.' },
      { title: 'One source of truth', text: 'Each number appears the same way everywhere.' },
      { title: 'Confirm everything', text: 'Every action ends with a clear confirmation.' },
    ],
    shipped: ['Token sale site', 'Sale details section', 'Purchase steps'],
    learnings: [
      'Trust is built by structure: answering the right question at the right moment.',
      'Consistent numbers matter as much as design when money is involved.',
    ],
  },
}
