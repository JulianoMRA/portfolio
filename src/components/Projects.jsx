import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { useLanguage } from '../contexts/LanguageContext'
import { FEATURED_PROJECTS, MORE_PROJECTS, PROJECTS } from '../data/projects'
import DeviceFrame from './DeviceFrame'
import { Reveal } from './MotionPrimitives'
import { EASE_EDITORIAL } from '../lib/motion'
import './Projects.css'

const Projects = () => {
    const { t, pick } = useLanguage()
    const leadProject = FEATURED_PROJECTS[0]
    const pinnedProject = FEATURED_PROJECTS[1]
    const comparePool = [...FEATURED_PROJECTS.slice(2), ...MORE_PROJECTS]
    const [compareIdx, setCompareIdx] = useState(0)
    const comparedProject = comparePool[compareIdx] || comparePool[0]

    return (
        <section id="work" className="section section--bordered work">
            <div className="container">
                <Reveal className="section-header">
                    <h2 className="section-title">
                        {t('work.titleA')} {t('work.titleAccent')}
                    </h2>
                    <p className="section-lead">{t('work.lead')}</p>
                </Reveal>

                {leadProject && (
                    <Reveal as="article" className="work-spread">
                        <div className="work-spread__visual">
                            <Link
                                to={`/projetos/${leadProject.slug}`}
                                className="work-visual-link"
                                aria-label={`${pick(leadProject.title)}: ${t('work.readCase')}`}
                            >
                                <DeviceFrame project={leadProject} />
                            </Link>
                        </div>

                        <div className="work-spread__body">
                            <p className="work-meta">
                                <span>{pick(leadProject.category)}</span>
                                <span className="tnum">{leadProject.version}</span>
                                {leadProject.visibility === 'private' && (
                                    <span>{t('work.privateRepo')}</span>
                                )}
                            </p>

                            <h3 className="work-spread__title">
                                <Link to={`/projetos/${leadProject.slug}`}>
                                    {pick(leadProject.title)}
                                </Link>
                            </h3>

                            <p className="work-spread__tagline">{pick(leadProject.tagline)}</p>
                            <p className="work-spread__summary">{pick(leadProject.summary)}</p>

                            <dl className="work-ledger">
                                {leadProject.metrics.map((metric, idx) => (
                                    <div key={idx} className="work-ledger__item">
                                        <dt className="tnum">{metric.value}</dt>
                                        <dd>{pick(metric.label)}</dd>
                                    </div>
                                ))}
                            </dl>

                            <p className="work-stack">{leadProject.tags.slice(0, 6).join(' · ')}</p>

                            <div className="work-actions">
                                <Link to={`/projetos/${leadProject.slug}`} className="btn btn--primary">
                                    {t('work.readCase')}
                                </Link>
                                {leadProject.liveUrl && (
                                    <a
                                        href={leadProject.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn--secondary"
                                    >
                                        {t('work.liveLabel')}
                                    </a>
                                )}
                            </div>
                        </div>
                    </Reveal>
                )}

                {pinnedProject && comparedProject && (
                    <Reveal className="work-compare">
                        <div className="work-compare__bar">
                            <h3 className="work-compare__heading">{t('work.moreTitle')}</h3>
                            <div className="work-compare__tabs" role="tablist" aria-label={t('work.moreTitle')}>
                                {comparePool.map((proj, idx) => {
                                    const active = idx === compareIdx
                                    return (
                                        <button
                                            key={proj.slug}
                                            type="button"
                                            role="tab"
                                            aria-selected={active}
                                            className={`work-compare__tab ${active ? 'is-active' : ''}`}
                                            onClick={() => setCompareIdx(idx)}
                                        >
                                            {pick(proj.title)}
                                        </button>
                                    )
                                })}
                            </div>
                        </div>

                        <div className="work-compare__grid">
                            <article className="compare-pane">
                                <Link
                                    to={`/projetos/${pinnedProject.slug}`}
                                    className="work-visual-link"
                                    aria-label={`${pick(pinnedProject.title)}: ${t('work.readCase')}`}
                                >
                                    <DeviceFrame project={pinnedProject} compact />
                                </Link>
                                <div className="compare-pane__caption">
                                    <p className="work-meta">
                                        <span>{pick(pinnedProject.category)}</span>
                                        <span className="tnum">{pinnedProject.version}</span>
                                    </p>
                                    <h4 className="compare-pane__title">
                                        <Link to={`/projetos/${pinnedProject.slug}`}>
                                            {pick(pinnedProject.title)}
                                        </Link>
                                    </h4>
                                    <p className="compare-pane__summary">{pick(pinnedProject.summary)}</p>
                                    <p className="compare-pane__proof tnum">
                                        {pinnedProject.metrics[0].value}{' '}
                                        {pick(pinnedProject.metrics[0].label)} ·{' '}
                                        {pinnedProject.metrics[1].value}{' '}
                                        {pick(pinnedProject.metrics[1].label)}
                                    </p>
                                    <div className="compare-pane__links">
                                        <Link
                                            to={`/projetos/${pinnedProject.slug}`}
                                            className="text-link"
                                        >
                                            {t('work.readCase')}
                                        </Link>
                                    </div>
                                </div>
                            </article>

                            <AnimatePresence mode="wait" initial={false}>
                                <motion.article
                                    key={comparedProject.slug}
                                    className="compare-pane"
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -6 }}
                                    transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                                >
                                    <Link
                                        to={`/projetos/${comparedProject.slug}`}
                                        className="work-visual-link"
                                        aria-label={`${pick(comparedProject.title)}: ${t('work.readCase')}`}
                                    >
                                        <DeviceFrame project={comparedProject} compact />
                                    </Link>
                                    <div className="compare-pane__caption">
                                        <p className="work-meta">
                                            <span>{pick(comparedProject.category)}</span>
                                            <span className="tnum">{comparedProject.version}</span>
                                        </p>
                                        <h4 className="compare-pane__title">
                                            <Link to={`/projetos/${comparedProject.slug}`}>
                                                {pick(comparedProject.title)}
                                            </Link>
                                        </h4>
                                        <p className="compare-pane__summary">
                                            {pick(comparedProject.summary)}
                                        </p>
                                        <p className="compare-pane__proof tnum">
                                            {comparedProject.metrics[0].value}{' '}
                                            {pick(comparedProject.metrics[0].label)} ·{' '}
                                            {comparedProject.metrics[1].value}{' '}
                                            {pick(comparedProject.metrics[1].label)}
                                        </p>
                                        <div className="compare-pane__links">
                                            <Link
                                                to={`/projetos/${comparedProject.slug}`}
                                                className="text-link"
                                            >
                                                {t('work.readCase')}
                                            </Link>
                                            {comparedProject.liveUrl && (
                                                <a
                                                    href={comparedProject.liveUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="compare-pane__ext"
                                                >
                                                    {t('work.liveLabel')}
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </motion.article>
                            </AnimatePresence>
                        </div>
                    </Reveal>
                )}

                <Reveal className="work-index">
                    <div className="work-index__head">
                        <h3 className="work-index__title">{t('work.moreEyebrow')}</h3>
                        <p className="work-index__lead">{t('work.moreLead')}</p>
                    </div>

                    <ol className="work-index__list">
                        {PROJECTS.map((project) => (
                            <li key={project.slug} className="work-index__row">
                                <div className="work-index__name">
                                    <Link to={`/projetos/${project.slug}`} className="work-index__link">
                                        {pick(project.title)}
                                    </Link>
                                    <span className="work-index__cat">{pick(project.category)}</span>
                                </div>

                                <span className="work-index__metric tnum">
                                    {project.metrics[0].value} {pick(project.metrics[0].label)}
                                </span>

                                <span className="work-index__stack">
                                    {project.tags.slice(0, 3).join(' · ')}
                                </span>

                                <div className="work-index__actions">
                                    <Link to={`/projetos/${project.slug}`} className="text-link">
                                        {t('work.readCase')}
                                    </Link>
                                    {project.liveUrl && (
                                        <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="work-index__live"
                                        >
                                            {t('work.liveLabel')}
                                        </a>
                                    )}
                                </div>
                            </li>
                        ))}
                    </ol>
                </Reveal>
            </div>
        </section>
    )
}

export default Projects
