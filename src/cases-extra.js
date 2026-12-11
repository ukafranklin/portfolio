// Extra case study blocks, merged into cases.js by slug.
//   hmw      "How might we" problem statement (Overview)
//   mindmap  research themes branching from the core problem (Research)
//   compare  before/after comparison table (Research)
//   personas proto-personas built from research (Users)
//   journey  stages with doing / feeling (1–5) / pain / opportunity (Users)
//   flow     the main user flow; type: start | step | decision | end (Process)
// Personas are proto-personas: composites, not real people. Edit freely.

export const extras = {
  inclusive: {
    hmw: 'How might we give study teams one place to prepare a trial, instead of a dozen tools that each work differently?',
    mindmap: {
      center: 'Preparing a trial',
      branches: [
        { label: 'Participants', items: ['Sourcing', 'Eligibility', 'Outreach'] },
        { label: 'Sites', items: ['Feasibility', 'Location', 'Performance'] },
        { label: 'Money', items: ['Budgets', 'Forecasts', 'Approvals'] },
        { label: 'Compliance', items: ['Documents', 'Roles', 'Anonymisation'] },
      ],
    },
    compare: {
      options: ['Spreadsheets & email', 'Separate tools', 'Inclusive'],
      rows: [
        ['One place for every pre-trial task', 'no', 'no', 'yes'],
        ['Map and site data in one view', 'no', 'some', 'yes'],
        ['Same controls in every module', 'no', 'no', 'yes'],
        ['Roles and anonymisation built in', 'no', 'some', 'yes'],
      ],
    },
    personas: [
      { name: 'Study manager', avatar: 'cursor-3.png', role: 'Sets up new trials for a sponsor', quote: 'I spend more time chasing information than planning the study.', goals: ['See sourcing, sites and budget together', 'Spot risks before the study starts'], pains: ['Data spread across tools', 'Every module works differently'] },
      { name: 'Feasibility lead', avatar: 'cursor-4.png', role: 'Chooses which sites run the study', quote: 'I need to compare sites on the map and the numbers at the same time.', goals: ['Shortlist sites quickly', 'Back decisions with data'], pains: ['Switching between map and table', 'Crowded maps at low zoom'] },
    ],
    journey: [
      { stage: 'Plan', doing: 'Defines the study and who can take part', feeling: 3, pain: 'Requirements live in documents', opp: 'Start from a study template' },
      { stage: 'Source', doing: 'Finds and contacts participants', feeling: 2, pain: 'Lists kept in spreadsheets', opp: 'Sourcing tracked in one module' },
      { stage: 'Check sites', doing: 'Compares sites on location and performance', feeling: 2, pain: 'Map and data in separate places', opp: 'Pins with a selection card' },
      { stage: 'Budget', doing: 'Plans costs and gets sign-off', feeling: 3, pain: 'Figures copied between tools', opp: 'Budgets linked to sites' },
      { stage: 'Ready', doing: 'Hands over to the live trial', feeling: 4, pain: 'Documents gathered by hand', opp: 'One record carried into TrialEngine' },
    ],
    flow: [
      { label: 'Open feasibility', type: 'start' },
      { label: 'Filter sites', type: 'step' },
      { label: 'Zoom the map', type: 'step' },
      { label: 'Site fits?', type: 'decision' },
      { label: 'Open pin card', type: 'step' },
      { label: 'Add to shortlist', type: 'end' },
    ],
  },

  trialengine: {
    hmw: 'How might we keep a regulated, multi-module trial platform clear enough to use correctly the first time?',
    mindmap: {
      center: 'Running a live trial',
      branches: [
        { label: 'Data', items: ['EDC', 'eCOA & PRO', 'Randomisation'] },
        { label: 'Records', items: ['eTMF', 'eConsent', 'Audit trail'] },
        { label: 'Quality', items: ['QMS', 'Access logs', 'Deviations'] },
        { label: 'People', items: ['Sites', 'Sponsors', 'Monitors'] },
      ],
    },
    compare: {
      options: ['Log lists', 'Old dashboard', 'TrialEngine'],
      rows: [
        ['Headline numbers at a glance', 'no', 'some', 'yes'],
        ['Filters for investigating activity', 'no', 'some', 'yes'],
        ['Same components across modules', 'no', 'no', 'yes'],
      ],
    },
    personas: [
      { name: 'Site coordinator', avatar: 'cursor-2.png', role: 'Enters trial data between patient visits', quote: 'I have a few minutes between patients. The screen has to make sense straight away.', goals: ['Record data quickly and correctly', 'Know what is due next'], pains: ['Unfamiliar layouts in each module', 'Time pressure'] },
      { name: 'Quality manager', avatar: 'cursor-3.png', role: 'Keeps the trial inspection-ready', quote: 'When an auditor asks a question, I need the answer in minutes, not hours.', goals: ['Investigate access and changes fast', 'Show compliance clearly'], pains: ['Long raw log lists', 'Hard to spot unusual activity'] },
    ],
    journey: [
      { stage: 'Log in', doing: 'Signs in with the right role', feeling: 3, pain: 'Unclear what each role can see', opp: 'Role-aware home screen' },
      { stage: 'Capture', doing: 'Enters patient data in EDC', feeling: 3, pain: 'Forms differ by module', opp: 'Shared form components' },
      { stage: 'Check', doing: 'Reviews queries and deviations', feeling: 2, pain: 'Hard to see what needs action', opp: 'Clear status and priorities' },
      { stage: 'Audit', doing: 'Answers an auditor’s question', feeling: 1, pain: 'Scrolling through raw logs', opp: 'KPI dashboard with filters' },
    ],
    flow: [
      { label: 'Open access logs', type: 'start' },
      { label: 'Read KPIs', type: 'step' },
      { label: 'Anything unusual?', type: 'decision' },
      { label: 'Filter by user & date', type: 'step' },
      { label: 'Export evidence', type: 'end' },
    ],
  },

  'nigerian-navy-tms': {
    hmw: 'How might we help instructors run courses and record assessments without being tied to a desk?',
    mindmap: {
      center: 'Running naval training',
      branches: [
        { label: 'Courses', items: ['Planning', 'Schedules', 'Instructors'] },
        { label: 'Trainees', items: ['Enrolment', 'Progress', 'Records'] },
        { label: 'Assessment', items: ['Tests', 'Results', 'Sign-off'] },
        { label: 'Access', items: ['Roles', 'Security', 'Reporting'] },
      ],
    },
    personas: [
      { name: 'Course instructor', avatar: 'cursor-2.png', role: 'Runs courses and assesses trainees', quote: 'I am in the classroom or on deck most of the day. Updates have to be quick.', goals: ['See today’s sessions at a glance', 'Record results on the spot'], pains: ['Records kept in different places', 'Little time at a desk'] },
      { name: 'Training officer', avatar: 'cursor-1.png', role: 'Oversees courses across the unit', quote: 'I need to know who is on track and who needs attention.', goals: ['Track progress across courses', 'Plan schedules ahead'], pains: ['No single view of trainees', 'Manual reports'] },
    ],
    journey: [
      { stage: 'Plan', doing: 'Sets up a course and schedule', feeling: 3, pain: 'Plans kept separately', opp: 'Course templates' },
      { stage: 'Enrol', doing: 'Adds trainees to the course', feeling: 3, pain: 'Lists re-typed', opp: 'Shared trainee records' },
      { stage: 'Teach', doing: 'Runs sessions and tracks attendance', feeling: 2, pain: 'Away from a desk', opp: 'Quick updates on the move' },
      { stage: 'Assess', doing: 'Records results and signs off', feeling: 2, pain: 'Results easy to mis-enter', opp: 'Guided assessment entry' },
    ],
    flow: [
      { label: 'Open course', type: 'start' },
      { label: 'Pick session', type: 'step' },
      { label: 'Record results', type: 'step' },
      { label: 'All passed?', type: 'decision' },
      { label: 'Sign off course', type: 'end' },
    ],
  },

  'food-security-index': {
    hmw: 'How might we show analysts what changed, where, and what needs attention first?',
    mindmap: {
      center: 'Tracking food security',
      branches: [
        { label: 'Indicators', items: ['Availability', 'Access', 'Prices'] },
        { label: 'Places', items: ['Regions', 'States', 'Comparison'] },
        { label: 'Time', items: ['Trends', 'Periods', 'Change'] },
        { label: 'People', items: ['Analysts', 'Decision makers', 'Reports'] },
      ],
    },
    compare: {
      options: ['Spreadsheets', 'Static reports', 'The Index'],
      rows: [
        ['Compare regions side by side', 'some', 'no', 'yes'],
        ['See change over time', 'some', 'some', 'yes'],
        ['Priorities at a glance', 'no', 'no', 'yes'],
      ],
    },
    personas: [
      { name: 'Data analyst', avatar: 'cursor-3.png', role: 'Prepares weekly food security updates', quote: 'Most of my week goes on answering the same questions from spreadsheets.', goals: ['Compare regions fast', 'Explain what changed'], pains: ['Manual spreadsheet work', 'No standard views'] },
      { name: 'Decision maker', avatar: 'cursor-1.png', role: 'Directs resources to where they are needed', quote: 'Just tell me what needs attention first.', goals: ['See priorities quickly', 'Trust the numbers'], pains: ['Too much detail up front', 'Reports out of date'] },
    ],
    journey: [
      { stage: 'Question', doing: 'Receives a question about a region', feeling: 3, pain: 'Unclear where the data is', opp: 'Views built around common questions' },
      { stage: 'Find', doing: 'Pulls the indicator data', feeling: 2, pain: 'Spreadsheets to merge', opp: 'Indicators in one place' },
      { stage: 'Compare', doing: 'Compares regions and periods', feeling: 2, pain: 'Charts built by hand', opp: 'Region comparison view' },
      { stage: 'Report', doing: 'Shares findings with leaders', feeling: 3, pain: 'Long reports nobody reads', opp: 'Lead with what changed' },
    ],
    flow: [
      { label: 'Open dashboard', type: 'start' },
      { label: 'Choose indicator', type: 'step' },
      { label: 'Select regions', type: 'step' },
      { label: 'Big change?', type: 'decision' },
      { label: 'Flag for action', type: 'end' },
    ],
  },

  routewatche: {
    hmw: 'How might we make live tracking readable in a single glance, on the move?',
    mindmap: {
      center: 'Staying safe on the road',
      branches: [
        { label: 'Tracking', items: ['Live location', 'Routes', 'ETAs'] },
        { label: 'Safety', items: ['Alerts', 'Check-ins', 'Contacts'] },
        { label: 'Fleet', items: ['Dashboard', 'Many journeys', 'History'] },
        { label: 'Context', items: ['On the move', 'Glanceable', 'Low attention'] },
      ],
    },
    personas: [
      { name: 'Driver', avatar: 'cursor-2.png', role: 'Out on deliveries most of the day', quote: 'I can only look at my phone for a second.', goals: ['Know the next stop', 'Get help fast if needed'], pains: ['Busy screens', 'Small tap targets'] },
      { name: 'Operations lead', avatar: 'cursor-4.png', role: 'Watches journeys from the dashboard', quote: 'I need to see which journey needs me right now.', goals: ['Spot problems early', 'See all journeys at once'], pains: ['Too much noise', 'Alerts that all look the same'] },
    ],
    journey: [
      { stage: 'Start', doing: 'Starts a journey in the app', feeling: 3, pain: 'Too many set-up steps', opp: 'One-tap start' },
      { stage: 'Travel', doing: 'Follows the route', feeling: 3, pain: 'Glancing at a busy screen', opp: 'Big, calm status view' },
      { stage: 'Alert', doing: 'Hits a problem on the road', feeling: 1, pain: 'Hard to call for help quickly', opp: 'Clear alert button' },
      { stage: 'Arrive', doing: 'Completes the journey', feeling: 4, pain: 'Manual confirmation', opp: 'Automatic arrival check-in' },
    ],
    flow: [
      { label: 'Open app', type: 'start' },
      { label: 'Start journey', type: 'step' },
      { label: 'Problem?', type: 'decision' },
      { label: 'Send alert', type: 'step' },
      { label: 'Arrive safely', type: 'end' },
    ],
  },

  polkadot: {
    hmw: 'How might we get someone new to Web3 from landing to taking part in one visit?',
    mindmap: {
      center: 'Joining a Web3 campaign',
      branches: [
        { label: 'Understand', items: ['What it is', 'Why join', 'Rewards'] },
        { label: 'Barriers', items: ['Jargon', 'Wallets', 'Too many steps'] },
        { label: 'Trust', items: ['Brand', 'Clarity', 'Proof'] },
        { label: 'Action', items: ['One journey', 'Clear CTA', 'Progress'] },
      ],
    },
    personas: [
      { name: 'Curious newcomer', avatar: 'cursor-4.png', role: 'Heard about the campaign on social media', quote: 'I like the idea, but I don’t know where to start.', goals: ['Understand it quickly', 'Join without risk'], pains: ['Jargon', 'Long set-up'] },
      { name: 'Crypto regular', avatar: 'cursor-1.png', role: 'Already uses wallets and dApps', quote: 'Just show me the steps and the reward.', goals: ['Take part fast', 'See the reward clearly'], pains: ['Slow, padded pages'] },
    ],
    journey: [
      { stage: 'Land', doing: 'Arrives from a social post', feeling: 3, pain: 'Unclear what the campaign is', opp: 'One-line explanation up top' },
      { stage: 'Learn', doing: 'Reads how it works', feeling: 2, pain: 'Web3 jargon', opp: 'Plain-language steps' },
      { stage: 'Join', doing: 'Connects and takes part', feeling: 2, pain: 'Too many steps', opp: 'Fewer, merged steps' },
      { stage: 'Done', doing: 'Sees confirmation and reward', feeling: 4, pain: 'No sense of progress', opp: 'Clear completion state' },
    ],
    flow: [
      { label: 'Land on site', type: 'start' },
      { label: 'Read the steps', type: 'step' },
      { label: 'Has a wallet?', type: 'decision' },
      { label: 'Connect wallet', type: 'step' },
      { label: 'Take part', type: 'end' },
    ],
  },

  slingshot: {
    hmw: 'How might we make a token sale feel trustworthy enough to buy into, without burying people in detail?',
    mindmap: {
      center: 'Buying into a token sale',
      branches: [
        { label: 'Trust', items: ['Team', 'Product', 'Security'] },
        { label: 'Numbers', items: ['Price', 'Allocation', 'Dates'] },
        { label: 'Steps', items: ['Eligibility', 'Wallet', 'Purchase'] },
        { label: 'After', items: ['Confirmation', 'Claiming', 'Support'] },
      ],
    },
    personas: [
      { name: 'Careful investor', avatar: 'cursor-3.png', role: 'Researches before buying', quote: 'I want to check every number before I commit.', goals: ['Verify the details', 'Understand the risk'], pains: ['Inconsistent figures', 'Hidden terms'] },
      { name: 'Early supporter', avatar: 'cursor-2.png', role: 'Follows the project closely', quote: 'I know the project. Tell me when and how to buy.', goals: ['Buy quickly when the sale opens'], pains: ['Unclear steps at launch'] },
    ],
    journey: [
      { stage: 'Discover', doing: 'Lands on the sale page', feeling: 3, pain: 'Unclear what is on offer', opp: 'Lead with the product' },
      { stage: 'Check', doing: 'Reviews price and terms', feeling: 2, pain: 'Numbers hard to find', opp: 'Key figures in one place' },
      { stage: 'Decide', doing: 'Decides whether to buy', feeling: 2, pain: 'Doubts about trust', opp: 'Answer questions in order' },
      { stage: 'Buy', doing: 'Completes the purchase', feeling: 4, pain: 'Unclear next step', opp: 'Clear confirmation' },
    ],
    flow: [
      { label: 'Open sale page', type: 'start' },
      { label: 'Check details', type: 'step' },
      { label: 'Eligible?', type: 'decision' },
      { label: 'Choose amount', type: 'step' },
      { label: 'Confirm purchase', type: 'end' },
    ],
  },
}
