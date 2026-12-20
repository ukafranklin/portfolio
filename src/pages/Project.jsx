import { projectTheme } from '../lib/projectTheme.js'
import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'motion/react'
import { projects, getProject, rgrid } from '../content.js'
import { getCase } from '../cases.js'
import { templateFor } from '../case-templates.js'
import { designs } from '../designs.js'
import { DesignGallery } from '../components/DesignGallery.jsx'
import { ChapterBar, goToChapter } from '../components/ChapterBar.jsx'
import { Mockup } from '../components/Mockups.jsx'
import { GiantTitle } from './Work.jsx'
import NotFound from './NotFound.jsx'
import { Reveal, WordReveal, Stagger, riseChild, Icon, Arrow, img, pad2, EASE, useIslandSection } from '../lib/motion.jsx'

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
  { id: 'problem', label: 'Challenge' },
  { id: 'role', label: 'My contribution' },
  { id: 'problems', label: 'Constraints' },
  { id: 'product', label: 'Design decisions' },
  { id: 'outcome', label: 'Outcomes' },
]

const WITH_DESIGNS = [...SECTIONS, { id: 'designs', label: 'Product gallery' }]

// One numbered chapter. Registers with the nav island so it shows "Project · Chapter".
function Chapter({ id, n, title, kicker, project, children }) {
  const ref = useRef(null)
  useIslandSection(ref, { title: project, sub: title })
  return (
    <section ref={ref} id={id} tabIndex={-1} className={`cs-ch cs-ch--${id}`}>
      <div className="cs-ch__in">
        <header className="cs-ch__head">
          <Reveal as="span" className="cs-ch__n"><b>{n}</b>{kicker}</Reveal>
          <WordReveal as="h2" className="cs-ch__title" text={title} />
        </header>
        <div className="cs-ch__body">{children}</div>
      </div>
    </section>
  )
}

export default function Project() {
  const { slug } = useParams()
  const p = getProject(slug)
  const c = getCase(slug)
  const ref = useRef(null)
  useIslandSection(ref, p ? { title: p.title, sub: p.kind } : null)
  if (!p) return <NotFound />

  const grouped = rgrid.sections.includes(p)
  const project = grouped ? rgrid : p
  const pos = projects.indexOf(project)
  const next = projects[(pos + 1) % projects.length]
  const meta = [
    [grouped ? 'Employer' : p.slug === 'rembot' ? 'University' : 'Client', p.client], ['Role', c?.role?.title || p.role], ['Timeline', c?.duration || p.year], ['Platform', project.platform], ['Type', project.kind],
  ].filter((m) => m[1])
  const images = designs[slug] || []
  const hasGallery = images.length > 0 || c?.gallery?.length > 0
  const items = hasGallery ? WITH_DESIGNS : SECTIONS
  const num = (id) => pad2(items.findIndex((x) => x.id === id) + 1)

  return (
    <article className={`case cs cs--${templateFor(c?.variant)}`} ref={ref} key={p.slug} style={projectTheme(p)}>
      <header className="pagehead casehead">
        <motion.div className="casehead__nav" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease: EASE }}>
          <Link className="pill" to="/work">← All work</Link> <span>{pad2(pos + 1)}<i>/{pad2(projects.length)}</i></span>
          {hasGallery ? (
            <a className="pill design-jump" href="#designs" onClick={e => goToChapter(e, 'designs')}>View designs ↓</a>
          ) : c?.mockups?.[0]?.image && <DesignGallery single images={[c.mockups[0]]} />}
        </motion.div>
        <div className="casehead__title">
          <GiantTitle text={project.title} className="giant giant--case" />
          {project.badge && (
            <motion.span className="pill pill--badge" initial={{ opacity: 0, scale: 0.5, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ type: 'spring', bounce: 0.5, delay: 0.7 }}>
              <Icon name={project.badgeIcon} size={16} />{project.badge}
            </motion.span>
          )}
        </div>
        <Reveal as="p" className="pagehead__intro" delay={0.5}>{project.summary}</Reveal>
      </header>

      <Stagger as="dl" className="cs-meta" stagger={0.06} delay={0.55}>
        {meta.map(([k, v]) => <motion.div key={k} variants={riseChild(10)}><dt>{k}</dt><dd>{v}</dd></motion.div>)}
      </Stagger>

      {grouped && (
        <section className="cs-products" aria-label="R.grid products">
          <nav aria-label="Explore R.grid">
            {rgrid.sections.map(section => (
              <Link key={section.slug} to={`/work/${section.slug}`} aria-current={p === section ? 'page' : undefined}>
                {section.title}
              </Link>
            ))}
          </nav>
          <p>{p.summary}</p>
          <a href="https://rgrid.tech/" target="_blank" rel="noopener noreferrer">Visit R.grid <Arrow /></a>
        </section>
      )}

      {c?.mockups?.[0] ? (
        <figure className="cs-visual">
          <div className="cs-cover">
            <Mockup slug={p.slug} m={c.mockups[0].image ? { image: p.image, kind: 'artwork', alt: p.title + ' project artwork' } : { ...c.mockups[0], caption: null }} />
          </div>
          <figcaption>
            {c.mockups[0].image ? 'Original project artwork and design mockups.' : 'Illustrative interface recreation with dummy data.'}
          </figcaption>
        </figure>
      ) : (
        <Parallax src={p.hero} className="bigimg cs-hero" alt={p.title} eager />
      )}

      {c && <ChapterBar items={items} />}

      {c && (
        <div className="cs-main">
          <Chapter id="problem" n={num('problem')} kicker="Project context" title={c.business.title || 'The challenge'} project={p.title}>
            <div className="cs-problem">
              <Reveal as="p" className="cs-lead">{c.business.problem}</Reveal>
              <motion.aside className="cs-opp" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.7, ease: EASE }}>
                <span className="cs-tag">The opportunity</span>
                <p>{c.business.opportunity}</p>
              </motion.aside>
            </div>
            {c.business.metrics && <div className="cs-metrics">
              <p className="cs-sub">Design goals</p>
              <Stagger className="cs-metrics__grid" stagger={0.08}>
                {c.business.metrics.map((m) => (
                  <motion.div key={m.label} className="cs-metric" variants={riseChild()}>
                    <span className="cs-dir" aria-hidden="true">{m.dir === 'up' ? '↑' : '↓'}</span>
                    <span>{m.label}</span>
                  </motion.div>
                ))}
              </Stagger>
            </div>}
          </Chapter>

          <Chapter id="role" n={num('role')} kicker="Responsibilities" title="My contribution" project={p.title}>
            <div className="cs-role">
              <div className="cs-role__card">
                <span className="cs-tag">{c.role.title}</span>
                <Reveal as="p" className="cs-role__sum">{c.role.summary}</Reveal>
                {c.role.with?.length > 0 && (
                  <p className="cs-with"><span>Partnered with</span>{c.role.with.map((w) => <i key={w}>{w}</i>)}</p>
                )}
              </div>
              <Stagger as="ol" className="cs-did" stagger={0.08}>
                {c.role.did.map((d, i) => (
                  <motion.li key={d} variants={riseChild()}><span>{pad2(i + 1)}</span><p>{d}</p></motion.li>
                ))}
              </Stagger>
            </div>
          </Chapter>

          <Chapter id="problems" n={num('problems')} kicker="Constraints" title="Understanding the problem" project={p.title}>
            <div className="cs-pu">
              <div className="cs-pu__col">
                <p className="cs-pu__label"><Icon name="box" size={18} />Product problems</p>
                <Stagger as="ul" stagger={0.07}>
                  {c.problems.product.map((x) => <motion.li key={x} variants={riseChild(12)}>{x}</motion.li>)}
                </Stagger>
              </div>
              <div className="cs-pu__col">
                <p className="cs-pu__label"><Icon name="thinking" size={18} />User problems</p>
                <Stagger as="ul" stagger={0.07}>
                  {c.problems.user.map((x) => <motion.li key={x} variants={riseChild(12)}>{x}</motion.li>)}
                </Stagger>
              </div>
            </div>
            <div className="cs-funnel" aria-hidden="true"><svg viewBox="0 0 100 40" preserveAspectRatio="none"><motion.path d="M25 0 C 25 22, 50 18, 50 40 M75 0 C 75 22, 50 18, 50 40" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: EASE }} /></svg></div>
            <motion.div className="cs-leads" initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.3, ease: EASE }}>
              <span className="cs-tag">Design implications</span>
              <p>{c.problems.leadsTo}</p>
            </motion.div>
          </Chapter>

          <Chapter id="product" n={num('product')} kicker="Design decisions" title="Designing the experience" project={p.title}>
            <div className="cs-mockups">
              {c.mockups.map((m, i) => (
                <div className="cs-example" key={i}>
                  {m.decision && (
                    <div className="cs-decision">
                      <h3>{m.decision}</h3>
                      <p>{m.rationale}</p>
                    </div>
                  )}
                  {(!m.image || m.image !== p.image) && <Mockup slug={p.slug} m={m} />}
                </div>
              ))}
            </div>
            {c.outcome.shipped?.length > 0 && (
              <div className="cs-shipped">
                <p className="cs-sub">What shipped</p>
                <Stagger as="ul" stagger={0.05}>
                  {c.outcome.shipped.map((x) => <motion.li key={x} variants={riseChild(8)}>{x}</motion.li>)}
                </Stagger>
              </div>
            )}
          </Chapter>

          <Chapter id="outcome" n={num('outcome')} kicker="Results and feedback" title="Outcomes & lessons" project={p.title}>
            <Reveal as="p" className="cs-lead cs-lead--out">{c.outcome.summary}</Reveal>
            {c.outcome.results && <Stagger className="cs-results" stagger={0.1}>
              {c.outcome.results.map((r) => (
                <motion.div key={r.label} className={`cs-result${r.value ? ' has-value' : ''}`} variants={riseChild()}>
                  {r.value ? <b className="cs-result__v">{r.value}</b> : <span className="cs-check" aria-hidden="true">✓</span>}
                  <span>{r.label}</span>
                </motion.div>
              ))}
            </Stagger>}
          </Chapter>
          {hasGallery && (
            <Chapter id="designs" n={num('designs')} kicker="Selected screens" title="Product gallery" project={p.title}>
              {images.length > 0 && <DesignGallery images={images} />}
              {c.gallery?.map((m, i) => <Mockup key={i} slug={slug} m={m} />)}
            </Chapter>
          )}
        </div>
      )}

      {grouped && (
        <Link className="cs-continue" to={p === rgrid.sections[0] ? '/work/trialengine' : '/work/inclusive'}>
          {p === rgrid.sections[0] ? 'Continue with TrialEngine' : 'Explore Inclusive'} <Arrow size={22} />
        </Link>
      )}

      <section className="next" style={projectTheme(next)}>
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.9, ease: EASE }}>
          <Link to={`/work/${next.slug}`} className="next__card" data-cursor="view" data-cursor-label="Next">
            <motion.span className="next__text" initial="rest" whileHover="hover" animate="rest">
              <span className="next__top"><span>Next project</span><span className="pill pill--white">{pad2(((pos + 1) % projects.length) + 1)}<i>/{pad2(projects.length)}</i></span></span>
              {next.badge && <span className="pill pill--white next__badge"><Icon name={next.badgeIcon} size={16} />{next.badge}</span>}
              <motion.span className="next__title" variants={{ rest: { x: 0 }, hover: { x: 10 } }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>{next.title}</motion.span>
              <span className="next__statement">{next.statement}</span>
              <span className="next__meta">{next.client !== next.title && <b>{next.client}</b>} {next.kind}, {next.year}<motion.span className="round round--white" variants={{ rest: { rotate: 0 }, hover: { rotate: 45 } }}><Arrow /></motion.span></span>
            </motion.span>
            <span className="next__media"><img src={img(next.image)} alt="" loading="lazy" /></span>
          </Link>
        </motion.div>
      </section>
    </article>
  )
}
