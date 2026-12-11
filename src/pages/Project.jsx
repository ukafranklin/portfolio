import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'motion/react'
import { projects, getProject } from '../content.js'
import { getCase } from '../cases.js'
import { MindMap, Compare, Personas, Journey, Flow, ChapterBar } from '../components/CaseBlocks.jsx'
import { GiantTitle } from './Work.jsx'
import NotFound from './NotFound.jsx'
import { Reveal, WordReveal, Stagger, riseChild, CountUp, Icon, Arrow, img, pad2, EASE, useIslandSection, accentVars, ACC } from '../lib/motion.jsx'

function Parallax({ src, className, alt = '', strength = 0.12, eager }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength * 50}%`, `${strength * 50}%`])
  return (
    <motion.figure
      ref={ref}
      className={className}
      initial={{ clipPath: 'inset(12% 12% 12% 12% round 12px)', opacity: 0 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 12px)', opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.1, ease: EASE }}
    >
      <motion.img src={img(src)} alt={alt} style={{ y, scale: 1 + strength }} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </motion.figure>
  )
}

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'research', label: 'Research' },
  { id: 'users', label: 'Users' },
  { id: 'process', label: 'Process' },
  { id: 'testing', label: 'Testing' },
  { id: 'outcome', label: 'Outcome' },
  { id: 'reflection', label: 'Reflection' },
]

// One numbered chapter of the case study. Registers with the nav island so it
// shows "Project · Chapter" while you read.
function Chapter({ id, n, title, intro, project, tone, children }) {
  const ref = useRef(null)
  useIslandSection(ref, { title: project, sub: title })
  return (
    <section ref={ref} id={id} className={`cs-ch${tone ? ' cs-ch--' + tone : ''}`} data-ch={id}>
      <div className="cs-ch__in">
        <header className="cs-ch__head">
          <div>
            <Reveal as="span" className="cs-ch__n">{n} / {title}</Reveal>
            <WordReveal as="h2" className="cs-ch__title" text={title} />
          </div>
          {intro && <Reveal as="p" className="cs-ch__intro" delay={0.1}>{intro}</Reveal>}
        </header>
        {children}
      </div>
    </section>
  )
}

function Block({ label, children, wide }) {
  return (
    <div className={`cs-block${wide ? ' cs-block--wide' : ''}`}>
      {label && <p className="cs-sub">{label}</p>}
      {children}
    </div>
  )
}

function Figure({ src, caption }) {
  if (!src) return null
  return (
    <figure className="cs-fig">
      <Parallax src={src} className="cs-fig__img" strength={0.06} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

export default function Project() {
  const { slug } = useParams()
  const p = getProject(slug)
  const c = getCase(slug) || {}
  const ref = useRef(null)
  useIslandSection(ref, p ? { title: p.title, sub: p.kind } : null)
  if (!p) return <NotFound />

  const pos = projects.indexOf(p)
  const next = projects[(pos + 1) % projects.length]
  const acc = ACC[p.accent] ? p.accent : 'lilac'
  const gallery = p.gallery || []
  const meta = [
    ['Client', p.client], ['Role', p.role], ['Duration', c.duration || p.year], ['Platform', p.platform], ['Category', c.category || p.kind],
  ].filter((m) => m[1])

  const has = {
    overview: !!(c.overview || p.statement),
    research: !!(c.research || c.mindmap),
    users: !!(c.personas || c.journey),
    process: !!(c.process || c.flow),
    testing: !!c.testing,
    outcome: !!(c.outcome || p.outcome),
    reflection: !!c.reflection,
  }
  const items = SECTIONS.filter((s) => has[s.id])
  const num = (id) => pad2(items.findIndex((s) => s.id === id) + 1)

  return (
    <article className="case cs" ref={ref} key={p.slug} style={accentVars(acc)}>
      <header className="pagehead casehead">
        <motion.p className="casehead__nav" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease: EASE }}>
          <Link className="pill" to="/work">← All work</Link> <span>{pad2(pos + 1)}<i>/{pad2(projects.length)}</i></span>
        </motion.p>
        <div className="casehead__title">
          <GiantTitle text={p.title} className="giant giant--case" />
          {p.badge && (
            <motion.span className="pill pill--badge" initial={{ opacity: 0, scale: 0.5, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ type: 'spring', bounce: 0.5, delay: 0.7 }}>
              <Icon name={p.badgeIcon} size={16} />{p.badge}
            </motion.span>
          )}
        </div>
        <Reveal as="p" className="pagehead__intro" delay={0.5}>{p.summary}</Reveal>
      </header>

      <Stagger as="dl" className="cs-meta" stagger={0.06} delay={0.55}>
        {meta.map(([k, v]) => <motion.div key={k} variants={riseChild(10)}><dt>{k}</dt><dd>{v}</dd></motion.div>)}
      </Stagger>

      <Parallax src={p.hero} className="bigimg cs-hero" alt={p.title} eager />

      <ChapterBar items={items} />

      <div className="cs-main">
        {has.overview && (
          <Chapter id="overview" n={num('overview')} title="Overview" project={p.title} intro={c.overview}>
            <div className="cs-split">
              <Reveal as="p" className="cs-lead">{p.statement}</Reveal>
              {c.features?.length > 0 && (
                <Block label="What it covers">
                  <Stagger as="ul" className="cs-chips" stagger={0.04}>
                    {c.features.map((f) => <motion.li key={f} variants={riseChild(8)}>{f}</motion.li>)}
                  </Stagger>
                </Block>
              )}
            </div>
            {c.hmw && (
              <motion.div className="cs-hmw" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.8, ease: EASE }}>
                <span className="cs-hmw__tag">The challenge</span>
                <p>{c.hmw}</p>
              </motion.div>
            )}
          </Chapter>
        )}

        {has.research && (
          <Chapter id="research" n={num('research')} title="Research & discovery" project={p.title} intro={c.research?.text}>
            {c.research?.stats?.length > 0 && (
              <Stagger className="cs-stats" stagger={0.1} style={{ '--n': c.research.stats.length }}>
                {c.research.stats.map((st) => (
                  <motion.div key={st.label} className="cs-stat" variants={riseChild()}>
                    <b className="cs-stat__v"><CountUp value={st.value} /></b>
                    <span className="cs-stat__l">{st.label}</span>
                    {st.note && <small>{st.note}</small>}
                  </motion.div>
                ))}
              </Stagger>
            )}
            {c.mindmap && <Block label="Mind map: what the problem is made of" wide><MindMap data={c.mindmap} /></Block>}
            {c.research?.findings?.length > 0 && (
              <Block label="Key findings">
                <Stagger as="ol" className="cs-findings" stagger={0.08}>
                  {c.research.findings.map((f, i) => (
                    <motion.li key={f.title} variants={riseChild()}>
                      <span className="cs-findings__n">{pad2(i + 1)}</span>
                      <div><h3>{f.title}</h3><p>{f.text}</p></div>
                    </motion.li>
                  ))}
                </Stagger>
              </Block>
            )}
            {c.compare && <Block label="How it compares"><Compare data={c.compare} /></Block>}
          </Chapter>
        )}

        {has.users && (
          <Chapter id="users" n={num('users')} title="Users" project={p.title} tone="grey" intro="Proto-personas built from the research, and the journey they take today, with the moments that hurt and the openings they create.">
            {c.personas?.length > 0 && <Block label="Personas"><Personas items={c.personas} /></Block>}
            {c.journey?.length > 0 && <Block label="Journey map" wide><Journey stages={c.journey} /></Block>}
          </Chapter>
        )}

        {has.process && (
          <Chapter id="process" n={num('process')} title="Design process" project={p.title} intro={c.process?.intro}>
            {c.process?.steps?.length > 0 && (
              <Stagger as="ol" className="cs-steps" stagger={0.1} style={{ '--n': c.process.steps.length }}>
                {c.process.steps.map((st, i) => (
                  <motion.li key={st.title} variants={riseChild()}>
                    <span className="cs-steps__n">{i + 1}</span>
                    <h3>{st.title}</h3><p>{st.text}</p>
                  </motion.li>
                ))}
              </Stagger>
            )}
            {c.flow?.length > 0 && <Block label="User flow" wide><Flow steps={c.flow} /></Block>}
            <Figure src={gallery[0]} caption={c.process?.figureCaption} />
          </Chapter>
        )}

        {has.testing && (
          <Chapter id="testing" n={num('testing')} title="Testing & review" project={p.title} tone="grey" intro={c.testing.text}>
            {c.testing.who?.length > 0 && (
              <p className="cs-who"><span>Reviewed with</span>{c.testing.who.map((w) => <i key={w}>{w}</i>)}</p>
            )}
            {c.testing.changes?.length > 0 && (
              <Stagger className="cs-changes" stagger={0.08}>
                <div className="cs-changes__head" aria-hidden="true"><span>What we found</span><span>What changed</span></div>
                {c.testing.changes.map((ch) => (
                  <motion.div key={ch.found} className="cs-change" variants={riseChild()}>
                    <p className="cs-change__found">{ch.found}</p>
                    <span className="cs-change__arrow" aria-hidden="true"><Arrow /></span>
                    <p className="cs-change__fix">{ch.changed}</p>
                  </motion.div>
                ))}
              </Stagger>
            )}
          </Chapter>
        )}

        {has.outcome && (
          <Chapter id="outcome" n={num('outcome')} title="Outcome" project={p.title}>
            <div className="cs-split">
              <Reveal as="p" className="cs-lead">{c.outcome?.text || p.outcome}</Reveal>
              {c.outcome?.results?.length > 0 && (
                <Stagger as="ul" className="cs-results" stagger={0.08}>
                  {c.outcome.results.map((r) => (
                    <motion.li key={r} variants={riseChild()}><span className="cs-check" aria-hidden="true">✓</span>{r}</motion.li>
                  ))}
                </Stagger>
              )}
            </div>
            <Figure src={gallery[1]} caption={p.title + ', final screens'} />
          </Chapter>
        )}

        {has.reflection && (
          <Chapter id="reflection" n={num('reflection')} title="Reflection" project={p.title}>
            <Stagger className="cs-reflect" stagger={0.1}>
              {c.reflection.challenge && (
                <motion.div className="cs-reflect__card" variants={riseChild()}>
                  <p className="cs-reflect__label"><Icon name="thinking" size={20} />Hardest part</p>
                  <p>{c.reflection.challenge}</p>
                </motion.div>
              )}
              {c.reflection.next && (
                <motion.div className="cs-reflect__card is-accent" variants={riseChild()}>
                  <p className="cs-reflect__label"><Icon name="sprout" size={20} />What I’d do next</p>
                  <p>{c.reflection.next}</p>
                </motion.div>
              )}
            </Stagger>
          </Chapter>
        )}
      </div>

      <section className="next" style={accentVars(next.accent)}>
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.9, ease: EASE }}>
          <Link to={`/work/${next.slug}`} className="next__card" data-cursor="view" data-cursor-label="Next">
            <motion.span className="next__text" initial="rest" whileHover="hover" animate="rest">
              <span className="next__top"><span>Next project</span><span className="pill pill--white">{pad2(((pos + 1) % projects.length) + 1)}<i>/{pad2(projects.length)}</i></span></span>
              {next.badge && <span className="pill pill--white next__badge"><Icon name={next.badgeIcon} size={16} />{next.badge}</span>}
              <span className="next__statement">{next.statement}</span>
              <motion.span className="next__title" variants={{ rest: { x: 0 }, hover: { x: 10 } }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>{next.title}</motion.span>
              <span className="next__meta"><b>{next.client}</b> {next.kind}, {next.year}<motion.span className="round round--white" variants={{ rest: { rotate: 0 }, hover: { rotate: 45 } }}><Arrow /></motion.span></span>
            </motion.span>
            <span className="next__media"><img src={img(next.image)} alt="" loading="lazy" /></span>
          </Link>
        </motion.div>
      </section>
    </article>
  )
}
