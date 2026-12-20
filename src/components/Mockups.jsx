import { useState } from 'react'
import { motion } from 'motion/react'
import { EASE, img } from '../lib/motion.jsx'

// Coded product mockups: illustrative recreations with dummy data.
// Colours come from the page accent (--a, --a-ink, --a-soft) so each project stays on its own palette.

const rise = (d = 0) => ({ initial: { opacity: 0.7, y: 8 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.05, margin: '100px 0px' }, transition: { duration: 0.32, ease: EASE, delay: Math.min(d, 0.08) } })
const grow = (d = 0, axis = 'scaleX') => ({ initial: { [axis]: 0 }, whileInView: { [axis]: 1 }, viewport: { once: true, amount: 0.3 }, transition: { duration: 0.9, ease: EASE, delay: d } })

function Browser({ url = 'app', children }) {
  return (
    <div className="mk-browser">
      <div className="mk-browser__bar"><i /><i /><i /><span>{url}</span></div>
      <div className="mk-browser__body">{children}</div>
    </div>
  )
}
function Phone({ children }) {
  return (
    <div className="mk-phone"><div className="mk-phone__notch" /><div className="mk-phone__screen">{children}</div></div>
  )
}
const Side = ({ items, active = 0, brand }) => (
  <aside className="mk-side">
    <b className="mk-side__brand">{brand}</b>
    {items.map((it, i) => <span key={it} className={i === active ? 'on' : ''}>{it}</span>)}
  </aside>
)

/* ---------------- dummy data per project ---------------- */
const D = {
  inclusive: {
    form: { title: 'Register your organisation', steps: ['Organisation', 'Team', 'Studies', 'Review'], at: 1, fields: [['Organisation name', 'Northgate Clinical'], ['Organisation type', 'Research site'], ['Primary contact', 'j.clarke@northgate.org'], ['Country', 'United Kingdom']], check: 'I agree to the data processing terms', cta: 'Continue' },
    profile: { name: 'Northgate Clinical', meta: 'Research site · North West', badges: ['Active', 'Class A'], tabs: ['Overview', 'Studies', 'Team', 'Documents'], facts: [['Open studies', '4'], ['Team members', '12'], ['Fit score', '88'], ['Joined', 'Mar 2025']], timeline: [['Today', 'Added to shortlist for Study RG-114'], ['2 days ago', 'Feasibility questionnaire returned'], ['1 week ago', 'Two new coordinators invited'], ['Mar 2025', 'Organisation registered']] },
    url: 'inclusive.app/feasibility', brand: 'Inclusive', nav: ['Studies', 'Sourcing', 'Feasibility', 'Finance', 'Documents'],
    sites: [['St Mary’s Research Unit', 'A', 92], ['Northgate Clinical', 'A', 88], ['Riverside Hospital', 'B', 74], ['Westbrook Health', 'B', 69], ['Elm Park Clinic', 'C', 51]],
    table: { title: 'Organisations', cols: ['Name', 'Status', 'Region', 'Fit'], rows: [['Northgate Clinical', 'Active', 'North West', 88], ['St Mary’s Research', 'Active', 'London', 92], ['Riverside Hospital', 'Review', 'Midlands', 74], ['Westbrook Health', 'Invited', 'South', 69], ['Elm Park Clinic', 'Review', 'Scotland', 51], ['Harbour Medical', 'Active', 'Wales', 81]] },
  },
  trialengine: {
    form: { title: 'Notification settings', steps: ['Channels', 'Events', 'Schedule'], at: 1, fields: [['Email digest', 'Daily at 08:00'], ['Query raised', 'Email and in-app'], ['Deviation logged', 'In-app only'], ['Access flagged', 'Email immediately']], check: 'Apply to all my studies', cta: 'Save settings' },
    profile: { name: 'Site 014 · St Mary’s', meta: 'Study RG-114 · London', badges: ['Active', 'Inspection-ready'], tabs: ['Profile', 'Staff', 'Training', 'Access'], facts: [['Staff', '9'], ['Training complete', '94%'], ['Open queries', '3'], ['Last monitored', '4 Dec']], timeline: [['09:41', 'J. Patel exported a dataset (flagged)'], ['09:38', 'Dr A. Okafor signed CRF 112'], ['Yesterday', 'New coordinator trained on eConsent'], ['2 Dec', 'Monitoring visit completed']] },
    url: 'trialengine.app/qms/access', brand: 'TrialEngine', nav: ['EDC', 'eTMF', 'eConsent', 'QMS', 'Finance'],
    kpis: [['Log-ins today', '1,284', '+4%'], ['Failed log-ins', '23', '−12%'], ['Role changes', '7', ''], ['Flagged events', '3', '']],
    table: { title: 'Site profiles', cols: ['Name', 'Role', 'Site', 'Training'], rows: [['Dr A. Okafor', 'PI', 'Site 014', 100], ['J. Patel', 'Coordinator', 'Site 014', 86], ['Dr L. Moreau', 'Sub-I', 'Site 022', 72], ['S. Bello', 'Coordinator', 'Site 022', 95], ['K. Nwosu', 'Pharmacist', 'Site 031', 60], ['Dr M. Ali', 'PI', 'Site 031', 100]] },
    rows: [['09:41', 'J. Patel', 'Exported dataset', 'flag'], ['09:38', 'Dr A. Okafor', 'Signed CRF 112', ''], ['09:22', 'Unknown', 'Failed log-in ×3', 'flag'], ['09:10', 'S. Bello', 'Updated consent', '']],
  },
  'nigerian-navy-tms': {
    form: { title: 'Record assessment', steps: ['Trainee', 'Scores', 'Sign-off'], at: 1, fields: [['Trainee', 'C. Eze'], ['Assessment', 'Practical navigation'], ['Score', '78 / 100'], ['Result', 'Pass']], check: 'I confirm this result is correct', cta: 'Submit result' },
    profile: { name: 'Cadet C. Eze', meta: 'Seamanship Basics · Cohort 12', badges: ['On track', 'Week 6 of 10'], tabs: ['Progress', 'Attendance', 'Assessments', 'Notes'], facts: [['Attendance', '96%'], ['Average score', '78'], ['Assessments', '5 of 8'], ['Instructor', 'Lt. Bako']], timeline: [['Today', 'Passed practical navigation (78)'], ['Mon', 'Attended damage control drill'], ['Last week', 'Passed written test (81)'], ['Week 1', 'Enrolled in Cohort 12']] },
    url: 'tms.navy/courses', brand: 'TMS', nav: ['Courses', 'Trainees', 'Assessments', 'Reports'],
    course: 'Seamanship Basics · Cohort 12',
    trainees: [['A. Ibrahim', 92, 'Passed'], ['C. Eze', 78, 'On track'], ['F. Musa', 64, 'On track'], ['T. Adeyemi', 41, 'At risk'], ['O. Okon', 88, 'Passed']],
    kpis: [['Active courses', '18', ''], ['Trainees', '342', ''], ['On track', '87%', '+3%'], ['At risk', '21', '−5']],
    rows: [['Navigation II', 'Lt. Bako', '24 trainees', ''], ['Damage control', 'CPO Etim', '31 trainees', 'flag'], ['Signals', 'Lt. Uche', '18 trainees', '']],
  },
  'food-security-index': {
    form: { title: 'Build a comparison', steps: ['Indicator', 'Regions', 'Period'], at: 1, fields: [['Indicator', 'Food access'], ['Regions', 'North East, North West'], ['Compare with', 'Previous quarter'], ['Show', 'Change and rank']], check: 'Highlight significant changes only', cta: 'Show comparison' },
    profile: { name: 'North East', meta: 'Region · 6 states', badges: ['Severity: High', 'Worsening'], tabs: ['Summary', 'Indicators', 'Markets', 'Reports'], facts: [['Index score', '72'], ['Change', '+6'], ['Maize price', '+14%'], ['Updated', 'Today']], timeline: [['Today', 'Maize price up 14% in Borno markets'], ['This week', 'Food access score moved to High'], ['Last month', 'Rainfall below seasonal average'], ['Q2', 'Region flagged for monitoring']] },
    url: 'fsi.gov/overview', brand: 'Food Security Index', nav: ['Overview', 'Indicators', 'Regions', 'Reports'],
    regions: [['North East', 72, '+6'], ['North West', 64, '+3'], ['North Central', 51, '−2'], ['South West', 38, '−4'], ['South South', 34, '+1'], ['South East', 29, '−3']],
    kpis: [['Index score', '48.6', '+2.1'], ['Regions worsening', '3', ''], ['Price pressure', 'High', ''], ['Data updated', 'Today', '']],
    rows: [['Maize price', 'North East', 'Up 14%', 'flag'], ['Market access', 'North West', 'Down 6%', 'flag'], ['Rainfall', 'South West', 'Normal', '']],
  },
  routewatche: {
    form: { title: 'Plan a journey', steps: ['Route', 'Driver', 'Safety'], at: 0, fields: [['From', 'Lagos depot'], ['To', 'Ibadan depot'], ['Departure', 'Today, 12:30'], ['Check-ins', 'Every 45 minutes']], check: 'Alert operations if a check-in is missed', cta: 'Start journey' },
    profile: { name: 'Journey RW-2041', meta: 'Lagos → Ibadan · Driver: T. Ade', badges: ['On route', 'On time'], tabs: ['Live', 'Timeline', 'Driver', 'Alerts'], facts: [['ETA', '14:32'], ['Distance left', '42 km'], ['Check-ins', '3 of 4'], ['Alerts', 'None']], timeline: [['13:58', 'Checked in at Ogere'], ['13:10', 'Checked in at Sagamu'], ['12:34', 'Journey started'], ['12:20', 'Vehicle check completed']] },
    url: 'ops.routewatche.com', brand: 'RouteWatche', nav: ['Live', 'Journeys', 'Alerts', 'Drivers'],
    kpis: [['Live journeys', '146', ''], ['On time', '93%', '+2%'], ['Open alerts', '2', ''], ['Avg. delay', '4 min', '−1']],
    rows: [['RW-2041', 'Lagos → Ibadan', 'On route', ''], ['RW-2038', 'Ikeja → Lekki', 'Alert raised', 'flag'], ['RW-2035', 'Abuja → Kaduna', 'Arrived', '']],
  },
  polkadot: {
    form: { title: 'Take part in the launch', steps: ['About you', 'Wallet', 'Confirm'], at: 0, fields: [['Email', 'ada@example.com'], ['How did you hear about us?', 'Social media'], ['New to Web3?', 'Yes, show me the basics'], ['Country', 'Nigeria']], check: 'Send me a reminder when it starts', cta: 'Continue' },
    profile: { name: 'You’re in!', meta: 'Participation confirmed', badges: ['Step 3 of 3', 'Confirmed'], tabs: ['Status', 'Rewards', 'Help'], facts: [['Status', 'Confirmed'], ['Reward', 'Pending'], ['Wallet', '0x7f…a91c'], ['Joined', 'Today']], timeline: [['Now', 'Participation confirmed'], ['2 min ago', 'Wallet connected'], ['5 min ago', 'Read how it works'], ['Today', 'Arrived from social']] },
    url: 'campaign.polkadot', brand: 'Polkadot', hero: 'Join the launch in three steps', sub: 'No jargon. No guesswork. Take part in a few minutes.',
    steps: ['Read how it works', 'Connect a wallet', 'Take part'],
  },
  slingshot: {
    form: { title: 'Buy SLING', steps: ['Eligibility', 'Amount', 'Confirm'], at: 1, fields: [['Wallet', '0x3b…e204'], ['You pay', '1,000 USDC'], ['You get', '12,500 SLING'], ['Price', '$0.08 per token']], check: 'I have read the sale terms', cta: 'Review purchase' },
    profile: { name: 'Purchase confirmed', meta: '12,500 SLING · 1,000 USDC', badges: ['Confirmed on-chain', 'Vesting'], tabs: ['Receipt', 'Vesting', 'Help'], facts: [['Tokens', '12,500'], ['Paid', '1,000 USDC'], ['Unlocks', '12 months'], ['Tx', '0x91…c3d2']], timeline: [['Now', 'Purchase confirmed on-chain'], ['Month 1', 'First unlock: 1,042 SLING'], ['Month 6', 'Half unlocked'], ['Month 12', 'Fully unlocked']] },
    url: 'slingshot.finance/sale', brand: 'Slingshot', hero: 'Trade any token, on any chain', sub: 'The Slingshot token sale is live. Check the details, then take part.',
    steps: ['What is Slingshot', 'Sale details', 'How to buy'],
  },
}
const pick = (slug) => D[slug] || D.inclusive

/* ---------------- mockups ---------------- */
function MapMock({ d }) {
  const pins = [[22, 30, 'A'], [38, 52, 'A'], [55, 28, 'B'], [63, 62, 'B'], [78, 40, 'C'], [46, 74, 'B'], [30, 70, 'C']]
  return (
    <Browser url={d.url}>
      <div className="mk-app">
        <Side items={d.nav} active={2} brand={d.brand} />
        <div className="mk-map-wrap">
          <div className="mk-map">
            <div className="mk-map__land" />
            {pins.map(([x, y, c], i) => (
              <motion.span key={i} className={`mk-pin is-${c}${i === 1 ? ' is-sel' : ''}`} style={{ left: `${x}%`, top: `${y}%` }} initial={{ scale: 0, y: -10 }} whileInView={{ scale: 1, y: 0 }} viewport={{ once: true }} transition={{ type: 'spring', bounce: 0.5, delay: 0.3 + i * 0.06 }}>
                <i>{c}</i>{i < 3 && <em>{d.sites[i]?.[0].split(' ')[0]}</em>}
              </motion.span>
            ))}
            <motion.div className="mk-card" style={{ left: '42%', top: '20%' }} {...rise(0.9)}>
              <b>{d.sites[1][0]}</b>
              <small>Class A · North West</small>
              <div className="mk-card__row"><span>Fit score</span><b>{d.sites[1][2]}</b></div>
              <div className="mk-bar"><motion.i style={{ width: `${d.sites[1][2]}%` }} {...grow(1)} /></div>
              <div className="mk-card__row"><span>Patients in reach</span><b>12.4k</b></div>
              <span className="mk-btn">Add to shortlist</span>
            </motion.div>
            <div className="mk-zoom"><i>+</i><i>−</i></div>
          </div>
          <div className="mk-list">
            {d.sites.slice(0, 4).map(([n, c, s], i) => (
              <motion.div key={n} className={`mk-list__row${i === 1 ? ' on' : ''}`} {...rise(0.2 + i * 0.05)}>
                <span className={`mk-tag is-${c}`}>{c}</span><span>{n}</span><b>{s}</b>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Browser>
  )
}

function TableMock({ d }) {
  const t = d.table
  return (
    <Browser url={d.url.replace(/\/[^/]*$/, '/' + t.title.toLowerCase().replace(/ /g, '-'))}>
      <div className="mk-app">
        <Side items={d.nav} active={0} brand={d.brand} />
        <div className="mk-main">
          <div className="mk-toolbar"><b>{t.title}</b><span className="mk-search">Search…</span><span className="mk-chip on">Status: Any</span><span className="mk-chip">Region</span><span className="mk-btn sm">+ New</span></div>
          <div className="mk-tablewrap">
            <div className="mk-table">
              <div className="mk-tr mk-th">{t.cols.map((c) => <span key={c}>{c}</span>)}</div>
              {t.rows.map((r, i) => (
                <motion.div key={r[0]} className={`mk-tr${i === 1 ? ' on' : ''}`} {...rise(0.15 + i * 0.05)}>
                  <span><i className="mk-av">{r[0].replace(/[^A-Z]/g, '').slice(0, 2)}</i>{r[0]}</span>
                  <span><em className={`mk-status s-${String(r[1]).toLowerCase().replace(/[^a-z]/g, '')}`}>{r[1]}</em></span>
                  <span>{r[2]}</span>
                  <span className="mk-score"><span className="mk-bar"><motion.i style={{ width: `${r[3]}%` }} {...grow(0.3 + i * 0.05)} /></span>{r[3]}</span>
                </motion.div>
              ))}
            </div>
            <motion.aside className="mk-drawer" initial={{ x: 40, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE, delay: 0.6 }}>
              <small>Details</small>
              <b>{t.rows[1][0]}</b>
              <em className="mk-status s-active">{t.rows[1][1]}</em>
              {[['Region', t.rows[1][2]], ['Owner', 'J. Clarke'], ['Updated', '2 days ago']].map(([k, v]) => <div key={k} className="mk-card__row"><span>{k}</span><b>{v}</b></div>)}
              <div className="mk-lines"><i /><i /><i /></div>
              <span className="mk-btn">Open record</span>
            </motion.aside>
          </div>
        </div>
      </div>
    </Browser>
  )
}

function DashMock({ d }) {
  const k = d.kpis || D.trialengine.kpis
  const rows = d.rows || D.trialengine.rows
  const line = 'M0 70 C 10 62, 18 66, 26 54 S 42 40, 52 46 S 70 30, 80 34 S 94 18, 100 22'
  return (
    <Browser url={d.url}>
      <div className="mk-app">
        <Side items={d.nav} active={d.nav.length > 3 ? 3 : 0} brand={d.brand} />
        <div className="mk-main">
          <div className="mk-toolbar"><b>Overview</b><span className="mk-chip on">Last 7 days</span><span className="mk-chip">All sites</span><span className="mk-chip">Role</span></div>
          <div className="mk-kpis">
            {k.map(([l, v, dl], i) => (
              <motion.div key={l} className="mk-kpi" {...rise(0.1 + i * 0.06)}>
                <small>{l}</small><b>{v}</b>{dl && <em className={dl.startsWith('−') ? 'down' : 'up'}>{dl}</em>}
              </motion.div>
            ))}
          </div>
          <div className="mk-charts">
            <div className="mk-panel">
              <small>Trend</small>
              <svg viewBox="0 0 100 80" preserveAspectRatio="none" className="mk-line">
                <motion.path d={line + ' L100 80 L0 80 Z'} className="area" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.8 }} />
                <motion.path d={line} vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: EASE, delay: 0.3 }} />
              </svg>
            </div>
            <div className="mk-panel">
              <small>By category</small>
              <div className="mk-bars">{[62, 84, 45, 70, 38, 90, 56].map((h, i) => <motion.i key={i} style={{ height: `${h}%` }} {...grow(0.3 + i * 0.05, 'scaleY')} />)}</div>
            </div>
          </div>
          <div className="mk-panel mk-feed">
            {rows.map((r, i) => (
              <motion.div key={i} className={`mk-feed__row${r[3] ? ' flag' : ''}`} {...rise(0.4 + i * 0.06)}>
                <span>{r[0]}</span><b>{r[1]}</b><span>{r[2]}</span>{r[3] && <em>Review</em>}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Browser>
  )
}

function RecordsMock({ d }) {
  return (
    <Browser url={d.url}>
      <div className="mk-app">
        <Side items={d.nav} active={0} brand={d.brand} />
        <div className="mk-main">
          <div className="mk-toolbar"><b>{d.course}</b><span className="mk-chip on">Week 6 of 10</span><span className="mk-btn sm">Record results</span></div>
          <div className="mk-records">
            {d.trainees.map(([n, p, s], i) => (
              <motion.div key={n} className="mk-rec" {...rise(0.15 + i * 0.06)}>
                <i className="mk-av">{n.replace(/[^A-Z]/g, '')}</i>
                <b>{n}</b>
                <span className="mk-dots">{Array.from({ length: 10 }, (_, j) => <i key={j} className={j < 6 ? (j === 3 && p < 50 ? 'miss' : 'on') : ''} />)}</span>
                <span className="mk-bar"><motion.i style={{ width: `${p}%` }} {...grow(0.4 + i * 0.05)} /></span>
                <em className={`mk-status s-${s.toLowerCase().replace(/[^a-z]/g, '')}`}>{s}</em>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Browser>
  )
}

function RegionsMock({ d }) {
  const tiles = [72, 64, 51, 38, 34, 29, 58, 46, 22, 67, 41, 31, 55, 26, 49, 61]
  const tone = (v) => (v > 65 ? 4 : v > 50 ? 3 : v > 35 ? 2 : 1)
  return (
    <Browser url={d.url.replace('overview', 'regions')}>
      <div className="mk-app">
        <Side items={d.nav} active={2} brand={d.brand} />
        <div className="mk-main">
          <div className="mk-toolbar"><b>Regions</b><span className="mk-chip on">Food access</span><span className="mk-chip">Q3 vs Q2</span></div>
          <div className="mk-charts">
            <div className="mk-panel">
              <small>Severity by state</small>
              <div className="mk-tiles">{tiles.map((v, i) => <motion.i key={i} className={`t${tone(v)}`} initial={{ scale: 0.4, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.03 }} />)}</div>
              <div className="mk-legend"><span>Low</span><i className="t1" /><i className="t2" /><i className="t3" /><i className="t4" /><span>High</span></div>
            </div>
            <div className="mk-panel">
              <small>Ranked, with change</small>
              {d.regions.map(([n, v, ch], i) => (
                <motion.div key={n} className="mk-rank" {...rise(0.2 + i * 0.05)}>
                  <span>{n}</span>
                  <span className="mk-bar"><motion.i style={{ width: `${v}%` }} {...grow(0.3 + i * 0.05)} /></span>
                  <b>{v}</b><em className={ch.startsWith('+') ? 'up bad' : 'down'}>{ch}</em>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Browser>
  )
}

function PhoneMock({ d, variant }) {
  if (variant === 'steps') {
    return (
      <div className="mk-phones">
        {[0, 1, 2].map((s) => (
          <motion.div key={s} {...rise(0.1 + s * 0.12)}>
            <Phone>
              <div className="mk-ph mk-ph--steps">
                <b className="mk-ph__brand">{d.brand}</b>
                <div className="mk-progress">{[0, 1, 2].map((j) => <i key={j} className={j <= s ? 'on' : ''} />)}</div>
                <small>Step {s + 1} of 3</small>
                <b className="mk-ph__h">{d.steps[s]}</b>
                <div className="mk-lines"><i /><i /><i style={{ width: '60%' }} /></div>
                {s === 1 && <div className="mk-wallets">{['Wallet A', 'Wallet B', 'Wallet C'].map((w) => <span key={w}>{w}</span>)}</div>}
                {s === 2 && <div className="mk-done">✓</div>}
                <span className="mk-btn wide">{s === 2 ? 'Done' : 'Continue'}</span>
              </div>
            </Phone>
          </motion.div>
        ))}
      </div>
    )
  }
  return (
    <div className="mk-phones">
      <motion.div {...rise(0.1)}>
        <Phone>
          <div className="mk-ph">
            <div className="mk-ph__map">
              <svg viewBox="0 0 100 160" preserveAspectRatio="none"><motion.path d="M20 150 C 30 110, 70 120, 60 80 S 30 40, 78 12" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: EASE, delay: 0.3 }} /></svg>
              <i className="me" style={{ left: '58%', top: '52%' }} /><i className="dest" style={{ left: '78%', top: '8%' }} />
            </div>
            <div className="mk-ph__sheet">
              <small>On route · RW-2041</small>
              <b className="mk-ph__h">Arriving 14:32</b>
              <div className="mk-card__row"><span>Next stop</span><b>Ibadan depot</b></div>
              <div className="mk-bar"><motion.i style={{ width: '64%' }} {...grow(0.8)} /></div>
            </div>
          </div>
        </Phone>
      </motion.div>
      <motion.div {...rise(0.25)}>
        <Phone>
          <div className="mk-ph mk-ph--alert">
            <small>Need help?</small>
            <b className="mk-ph__h">Hold to send an alert</b>
            <motion.div className="mk-sos" animate={{ scale: [1, 1.06, 1] }} transition={{ duration: 1.8, repeat: Infinity }}>SOS</motion.div>
            <span className="mk-chiprow"><em>Share location</em><em>Call ops</em></span>
          </div>
        </Phone>
      </motion.div>
      <motion.div {...rise(0.4)}>
        <Phone>
          <div className="mk-ph mk-ph--list">
            <small>Today</small>
            <b className="mk-ph__h">3 journeys</b>
            {[['Lagos → Ibadan', 'On route'], ['Ikeja → Lekki', 'Done'], ['Lekki → VI', 'Later']].map(([r, s]) => <div key={r} className="mk-ph__row"><b>{r}</b><em>{s}</em></div>)}
          </div>
        </Phone>
      </motion.div>
    </div>
  )
}

function LandingMock({ d }) {
  return (
    <Browser url={d.url}>
      <div className="mk-land">
        <div className="mk-land__nav"><b>{d.brand}</b><span>About</span><span>How it works</span><span>FAQ</span><span className="mk-btn sm">Take part</span></div>
        <div className="mk-land__hero">
          <motion.b {...rise(0.1)}>{d.hero}</motion.b>
          <motion.p {...rise(0.2)}>{d.sub}</motion.p>
          <motion.span className="mk-btn lg" {...rise(0.3)}>Get started →</motion.span>
        </div>
        <div className="mk-land__steps">
          {d.steps.map((s, i) => (
            <motion.div key={s} {...rise(0.4 + i * 0.08)}><i>{i + 1}</i><b>{s}</b><div className="mk-lines"><i /><i style={{ width: '70%' }} /></div></motion.div>
          ))}
        </div>
      </div>
    </Browser>
  )
}

function SaleMock({ d }) {
  return (
    <Browser url={d.url}>
      <div className="mk-sale">
        <div className="mk-sale__copy">
          <b className="mk-ph__brand">{d.brand}</b>
          <motion.b className="mk-sale__h" {...rise(0.1)}>Token sale is live</motion.b>
          <div className="mk-lines"><i /><i /><i style={{ width: '55%' }} /></div>
          <div className="mk-sale__facts">
            {[['Price', '$0.08'], ['Network', 'Multi-chain'], ['Vesting', '12 months'], ['Min. buy', '$100']].map(([k, v], i) => <motion.div key={k} {...rise(0.2 + i * 0.05)}><small>{k}</small><b>{v}</b></motion.div>)}
          </div>
        </div>
        <motion.div className="mk-sale__card" {...rise(0.3)}>
          <small>Raised so far</small>
          <b className="mk-sale__big">$16,000,000</b>
          <div className="mk-bar lg"><motion.i style={{ width: '100%' }} {...grow(0.6)} /></div>
          <div className="mk-card__row"><span>Sold</span><b>100%</b></div>
          <div className="mk-count">{[['00', 'd'], ['00', 'h'], ['00', 'm']].map(([n, u]) => <span key={u}><b>{n}</b>{u}</span>)}</div>
          <div className="mk-input"><span>You pay</span><b>1,000 USDC</b></div>
          <div className="mk-input"><span>You get</span><b>12,500 SLING</b></div>
          <span className="mk-btn wide">Buy tokens</span>
          <small className="mk-sale__note">✓ Purchase confirmed on-chain</small>
        </motion.div>
      </div>
    </Browser>
  )
}


function FormMock({ d }) {
  const f = d.form
  return (
    <Browser url={d.url.replace(/\/[^/]*$/, '/' + f.title.toLowerCase().replace(/[^a-z]+/g, '-'))}>
      <div className="mk-form">
        <aside className="mk-form__steps">
          <b className="mk-side__brand">{d.brand}</b>
          {f.steps.map((st, i) => (
            <span key={st} className={i < f.at ? 'done' : i === f.at ? 'on' : ''}><i>{i < f.at ? '✓' : i + 1}</i>{st}</span>
          ))}
        </aside>
        <div className="mk-form__main">
          <small>Step {f.at + 1} of {f.steps.length}</small>
          <motion.b className="mk-form__h" {...rise(0.1)}>{f.title}</motion.b>
          {f.fields.map(([l, v], i) => (
            <motion.label key={l} className={`mk-field${i === 1 ? ' is-focus' : ''}`} {...rise(0.15 + i * 0.06)}>
              <span>{l}</span><b>{v}</b>
            </motion.label>
          ))}
          <span className="mk-check"><i>✓</i>{f.check}</span>
          <div className="mk-form__foot"><span className="mk-btn ghost">Back</span><span className="mk-btn brand">{f.cta}</span></div>
        </div>
      </div>
    </Browser>
  )
}

function ProfileMock({ d }) {
  const p = d.profile
  return (
    <Browser url={d.url.replace(/\/[^/]*$/, '/' + p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}>
      <div className="mk-prof">
        <div className="mk-prof__head">
          <i className="mk-prof__av">{p.name.replace(/[^A-Za-z]/g, '').slice(0, 2).toUpperCase()}</i>
          <div><b>{p.name}</b><small>{p.meta}</small></div>
          <span className="mk-prof__badges">{p.badges.map((x, i) => <em key={x} className={i === 0 ? 'on' : ''}>{x}</em>)}</span>
        </div>
        <div className="mk-tabs">{p.tabs.map((t, i) => <span key={t} className={i === 0 ? 'on' : ''}>{t}</span>)}</div>
        <div className="mk-prof__body">
          <div className="mk-facts">
            {p.facts.map(([k, v], i) => <motion.div key={k} {...rise(0.1 + i * 0.05)}><small>{k}</small><b>{v}</b></motion.div>)}
          </div>
          <div className="mk-tl">
            <small>Activity</small>
            {p.timeline.map(([t, x], i) => (
              <motion.div key={i} className="mk-tl__row" {...rise(0.2 + i * 0.07)}><i /><span>{t}</span><b>{x}</b></motion.div>
            ))}
          </div>
        </div>
      </div>
    </Browser>
  )
}

function SystemMock({ d }) {
  return (
    <div className="mk-sys">
      <div className="mk-sys__head"><b>{d.brand}</b><span>Component library</span></div>
      <div className="mk-sys__grid">
        <motion.div className="mk-sys__card" {...rise(0.05)}>
          <small>Colour</small>
          <div className="mk-sw"><i style={{ background: 'var(--b)' }} /><i style={{ background: 'var(--a-ink)' }} /><i style={{ background: 'var(--a)' }} /><i style={{ background: 'var(--a-soft)' }} /><i style={{ background: '#0e0e0e' }} /><i style={{ background: '#f3f3f1' }} /></div>
        </motion.div>
        <motion.div className="mk-sys__card" {...rise(0.1)}>
          <small>Type</small>
          <b className="mk-sys__aa">Aa</b><span className="mk-sys__type"><b>Heading 24/28</b><span>Body 14/20</span><em>LABEL 11</em></span>
        </motion.div>
        <motion.div className="mk-sys__card" {...rise(0.15)}>
          <small>Buttons</small>
          <span className="mk-sys__row"><span className="mk-btn brand">Primary</span><span className="mk-btn">Secondary</span><span className="mk-btn ghost">Ghost</span></span>
        </motion.div>
        <motion.div className="mk-sys__card" {...rise(0.2)}>
          <small>Inputs</small>
          <label className="mk-field"><span>Label</span><b>Value</b></label>
          <label className="mk-field is-focus"><span>Focused</span><b>Typing…</b></label>
        </motion.div>
        <motion.div className="mk-sys__card" {...rise(0.25)}>
          <small>Status & chips</small>
          <span className="mk-sys__row"><em className="mk-status s-active">Active</em><em className="mk-status s-review">Review</em><em className="mk-status s-atrisk">At risk</em><span className="mk-chip on">Filter</span><span className="mk-chip">Chip</span></span>
        </motion.div>
        <motion.div className="mk-sys__card" {...rise(0.3)}>
          <small>Table row & toggle</small>
          <div className="mk-tr mk-sys__tr"><span><i className="mk-av">AB</i>Record name</span><span><em className="mk-status s-active">Active</em></span><span className="mk-score"><span className="mk-bar"><i style={{ width: '70%' }} /></span>70</span></div>
          <span className="mk-toggle"><i /></span>
        </motion.div>
      </div>
    </div>
  )
}

const KINDS = { map: MapMock, table: TableMock, dashboard: DashMock, records: RecordsMock, regions: RegionsMock, phone: PhoneMock, landing: LandingMock, sale: SaleMock, form: FormMock, profile: ProfileMock, system: SystemMock }

export function Mockup({ slug, m }) {
  if (m.pair) return <div className="mk-pair">{m.pair.map((x, i) => <Mockup key={i} slug={slug} m={x} />)}</div>
  return <Screen slug={slug} m={m} />
}

function Screen({ slug, m }) {
  const [expanded, setExpanded] = useState(false)
  const d = pick(slug)
  const C = KINDS[m.kind]
  return (
    <figure className={`mk mk--${m.kind}`}>
      <div className="mk__tools">
        <button type="button" aria-pressed={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Fit to width' : 'Enlarge view'}
        </button>
        {expanded && <span>Scroll sideways to explore</span>}
      </div>
      <div className="mk__viewport" tabIndex={expanded ? 0 : undefined}
        role={expanded ? 'region' : undefined} aria-label={expanded ? m.caption || 'Product preview' : undefined}>
        <div className="mk__stage">
          {m.image ? <img className="mk__img" src={img(m.image)} alt={m.caption || ''} loading="lazy" /> : C ? <C d={d} variant={m.variant} /> : null}
        </div>
      </div>
      {m.caption && <figcaption>{m.caption}{!m.image && <span> · Illustrative recreation, dummy data</span>}</figcaption>}
    </figure>
  )
}
