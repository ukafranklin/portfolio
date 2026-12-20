// Original project artwork and case notes from ndubu.framer.website/projects/{slug}.
export const archive = [
  {
    slug: 'datanexi', title: 'DataNexi', kind: 'Data collection platform', year: '2023',
    category: 'Enterprise and public sector', platform: 'Mobile app, website and admin dashboard',
    accent: 'lilac', image: 'archive/datanexi-0.png',
    summary: 'I designed the mobile app, website and admin dashboard for DataNexi. The challenge was to connect the person collecting data in the field with the team interpreting it.',
    statement: 'How does a response collected on a phone become an insight a team can use?',
    detail: {
      variant: 'bento', brand: '#6951D0', duration: '20 weeks · 2023',
      business: {
        problem: 'Analysts, researchers and business owners described spending time bringing scattered data together before they could begin answering questions.',
        opportunity: 'Connect data collection to project tracking so teams can review responses while fieldwork is still in progress.',
      },
      role: {
        title: 'Product designer',
        summary: 'I mapped how fieldwork, analysis and administration fit together across three interfaces.',
        did: ['Designed mobile onboarding and data entry.', 'Organised the web overview around data sources and insights.', 'Refined project tracking and administration after usability testing.'],
      },
      problems: {
        product: ['Separate collection and analysis tools left a gap between submitting data and seeing results.'],
        user: ['Field teams needed to work from a phone. Project managers needed a broader view of progress.'],
        leadsTo: 'Each interface needed to answer a different question about the same project.',
      },
      mockups: [
        { image: 'archive/datanexi-2.jpg', caption: 'DataNexi mobile project screens', decision: 'Keep fieldwork on the phone',
          rationale: 'I focused the mobile experience on getting started, collecting responses and checking the project on the move. The website gave analysts a central place to review data from multiple sources.' },
        { image: 'archive/datanexi-5.jpg', caption: 'Project monitoring dashboard', decision: 'Give administrators a wider view',
          rationale: 'I brought project progress and incoming data together on the dashboard so administrators could see how collection was progressing across projects.' },
      ],
      outcome: { summary: 'Early testers highlighted mobile onboarding and the ability to manage projects on the move. Administrators found the dashboard useful for following progress as data arrived.' },
    },
  },
  {
    slug: 'motion365', title: 'Motion365', kind: 'Mobile advertising platform', year: '2024',
    category: 'Enterprise and public sector', platform: 'Mobile apps, website and dashboards',
    accent: 'yellow', image: 'archive/motion365-0.jpg',
    summary: 'I designed the experience for businesses booking advertising on vehicles, drivers managing campaigns on the road and administrators overseeing the platform.',
    statement: 'Once an ad leaves the depot, how does the advertiser know where it goes?',
    detail: {
      variant: 'split', brand: '#574090', duration: '12 weeks · 2024',
      business: {
        problem: 'Advertisers interviewed about traditional billboards described a lack of visibility into campaigns after booking. A moving billboard added another question. Where was the vehicle?',
        opportunity: 'Connect campaign scheduling with GPS tracking so advertisers can follow a booking on the road.',
      },
      role: {
        title: 'Product designer', summary: 'I designed separate workflows for the people booking, running and overseeing campaigns.',
        did: ['Mapped campaign booking and scheduling for advertisers.', 'Designed the driver app and campaign tracking dashboard.', 'Iterated on navigation and performance tracking with beta feedback.'],
      },
      problems: {
        product: ['A booking describes a planned campaign. GPS data describes the vehicle’s actual journey.'],
        user: ['Drivers need their campaign details on the move. Advertisers need to review performance across a schedule.'],
        leadsTo: 'The booking and the journey needed to stay connected without putting every control into the driver app.',
      },
      mockups: [
        { image: 'archive/motion365-0.jpg', caption: 'Motion365 vehicle advertising concept', decision: 'Follow a campaign beyond the booking',
          rationale: 'The advertiser app handles booking and scheduling. Drivers manage the campaign from their own app, while the web dashboard lets advertisers follow vehicle activity in real time. GPS shows where a vehicle travelled. It cannot establish how many people saw an ad.' },
      ],
      outcome: { summary: 'During beta testing, advertisers singled out the web dashboard because they could review campaigns while they were running and decide when to make adjustments.' },
    },
  },
  {
    slug: 'tempo', title: 'Tempo', kind: 'Football community app', year: '2021',
    category: 'Apps and websites', platform: 'Mobile app', accent: 'pink', image: 'archive/tempo-0.png',
    summary: 'I designed Tempo around the way fans follow a match, from predicting the result before kick-off to checking the score and discussing the game with other supporters.',
    statement: 'A live score tells fans what happened. What did everyone think would happen?',
    detail: {
      variant: 'dark', brand: '#ED5B1F', duration: '14 weeks · 2021',
      business: {
        problem: 'Fans interviewed for Tempo wanted somewhere to compare predictions and discuss matches. Many of the apps reviewed focused on score updates alone.',
        opportunity: 'Give supporters a place to make a prediction, see what other fans expect and follow the result together.',
      },
      role: {
        title: 'Product designer', summary: 'I worked from low-fidelity wireframes through to interactive prototypes of the match experience.',
        did: ['Mapped live scores, predictions and forums.', 'Prototyped the interactions around a fixture.', 'Refined navigation and notifications after testing with football fans.'],
      },
      problems: {
        product: ['Scores, predictions and discussions compete for space on a small screen.'],
        user: ['A casual fan may want a quick score check. A regular supporter may want to join a debate.'],
        leadsTo: 'Fans needed quick access to scores even when they had no time to take part.',
      },
      mockups: [
        { image: 'archive/tempo-0.png', caption: 'Tempo mobile app designs', decision: 'Give each prediction a point of comparison',
          rationale: 'I designed the prediction flow so fans could compare their own forecast with the community’s. The forum gave them a place to discuss why they backed a team as the match unfolded.' },
      ],
      outcome: { summary: 'Fans testing Tempo particularly enjoyed comparing predictions with other supporters. They also used the forums to discuss team performance and upcoming fixtures.' },
    },
  },
  {
    slug: 'adebayo-adeleke', title: 'Adebayo Adeleke', kind: 'Consulting website', year: '2022',
    category: 'Apps and websites', platform: 'Responsive website', accent: 'blue', image: 'archive/adebayo-adeleke-0.png',
    summary: 'I designed a responsive website for Adebayo Adeleke, bringing his consulting services, writing and events on leadership and supply chain management into one place.',
    statement: 'How can readers move from an expert’s writing to the right consulting service?',
    detail: {
      variant: 'split', brand: '#0345F5', duration: '6 weeks · 2022',
      business: {
        problem: 'Adeleke and his team needed a site that could serve readers exploring his ideas and prospective clients looking to book a consultation.',
        opportunity: 'Make services, events and publications easy to find from any device.',
      },
      role: {
        title: 'Web designer', summary: 'I shaped the site structure and visual identity, working through the page layouts with client feedback.',
        did: ['Wireframed the homepage, services, blog and biography.', 'Developed the typography and colour palette.', 'Tested navigation and content layouts across phone, tablet and desktop.'],
      },
      problems: {
        product: ['A growing collection of articles and events could obscure the consulting offer.'],
        user: ['Visitors arriving for a specific service needed to find it without reading a full professional biography.'],
        leadsTo: 'The navigation had to distinguish reading, attending an event and booking a service.',
      },
      mockups: [
        { image: 'archive/adebayo-adeleke-1.jpg', caption: 'Homepage and publishing layouts', decision: 'Give each visit a clear starting point',
          rationale: 'I separated services, writing and background information in the navigation. A prospective client could explore the offer directly, while readers could go straight to the blog.' },
        { image: 'archive/adebayo-adeleke-3.jpg', caption: 'Featured publication on the website', decision: 'Let the work carry the identity',
          rationale: 'I used a restrained palette and a consistent type hierarchy to keep the emphasis on Adeleke’s publications and expertise across screen sizes.' },
      ],
      outcome: { summary: 'Test participants reported that they could find services, events and publications easily. They also highlighted the consistency of the mobile and desktop layouts.' },
    },
  },
]
