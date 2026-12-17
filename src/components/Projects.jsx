import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Lock } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { FEATURED_PROJECTS, MORE_PROJECTS } from '../data/projects'
import DeviceFrame from './DeviceFrame'
import { ParallaxStage, Reveal } from './MotionPrimitives'
import './Projects.css'

const Projects = () => {
    const { t, pick } = useLanguage()

    return (
        <section id="work" className="section section--bordered work">
            <div className="container">
                <Reveal className="section-header">
                    <span className="eyebrow">{t('work.eyebrow')}</span>
                    <h2 className="section-title">
                        {t('work.titleA')} <em>{t('work.titleAccent')}</em>
                    </h2>
                    <p className="section-lead">{t('work.lead')}</p>
                </Reveal>

                <div className="work__featured">
                    {FEATURED_PROJECTS.map((project, index) => (
                        <FeaturedProjectRow
                            key={project.slug}
                            project={project}
                            reversed={index % 2 === 1}
                            t={t}
                            pick={pick}
                        />
                    ))}
                </div>

                <div className="work__more">
                    <Reveal className="work__more-head">
                        <span className="eyebrow">{t('work.moreEyebrow')}</span>
                        <h3 className="work__more-title display-serif">{t('work.moreTitle')}</h3>
                        <p className="work__more-lead">{t('work.moreLead')}</p>
                    </Reveal>

                    <div className="work__more-grid">
                        {MORE_PROJECTS.map((project, idx) => (
                            <Reveal key={project.slug} delay={idx * 0.08} className="more-card-wrap">
                                <article className="more-card">
                                    <Link
                                        to={`/projetos/${project.slug}`}
                                        className="more-card__media"
                                        aria-label={`${pick(project.title)} — ${t('work.readCase')}`}
                                    >
                                        <DeviceFrame project={project} compact />
                                    </Link>
                                    <div className="more-card__body">
                                        <div className="more-card__meta">
                                            <span className="more-card__cat">{pick(project.category)}</span>
                                            <span className="chip chip--mono">{project.version}</span>
                                        </div>
                                        <h4 className="more-card__title">
                                            <Link to={`/projetos/${project.slug}`}>{pick(project.title)}</Link>
                                        </h4>
                                        <p className="more-card__summary">{pick(project.summary)}</p>

                                        <div className="more-card__metrics">
                                            {project.metrics.map((m, i) => (
                                                <div key={i} className="more-card__metric">
                                                    <strong className="tnum">{m.value}</strong>
                                                    <span>{pick(m.label)}</span>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="more-card__actions">
                                            <Link to={`/projetos/${project.slug}`} className="case-link">
                                                <span>{t('work.readCase')}</span>
                                                <ArrowRight size={15} />
                                            </Link>
                                            {project.liveUrl && (
                                                <a
                                                    href={project.liveUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="ext-link"
                                                >
                                                    <span>{t('work.liveLabel')}</span>
                                                    <ArrowUpRight size={14} />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

const FeaturedProjectRow = ({ project, reversed, t, pick }) => (
    <Reveal as="article" className={`showcase ${reversed ? 'is-reversed' : ''}`}>
        <div className="showcase__visual">
            <Link
                to={`/projetos/${project.slug}`}
                className="showcase__visual-link"
                aria-label={`${pick(project.title)} — ${t('work.readCase')}`}
            >
                <ParallaxStage offset={22}>
                    <DeviceFrame project={project} />
                </ParallaxStage>
            </Link>
        </div>

        <div className="showcase__content">
            <div className="showcase__top">
                <span className="showcase__cat">{pick(project.category)}</span>
                <span className="chip chip--mono">{project.version}</span>
                {project.visibility === 'private' && (
                    <span className="chip">
                        <Lock size={11} />
                        {t('work.privateRepo')}
                    </span>
                )}
            </div>

            <h3 className="showcase__title">
                <Link to={`/projetos/${project.slug}`}>{pick(project.title)}</Link>
            </h3>

            <p className="showcase__tagline">{pick(project.tagline)}</p>
            <p className="showcase__summary">{pick(project.summary)}</p>

            <dl className="showcase__metrics">
                {project.metrics.map((metric, idx) => (
                    <div key={idx} className="showcase__metric">
                        <dt className="tnum">{metric.value}</dt>
                        <dd>{pick(metric.label)}</dd>
                    </div>
                ))}
            </dl>

            <ul className="showcase__tags" aria-label="Stack">
                {project.tags.slice(0, 6).map((tag) => (
                    <li key={tag} className="chip">
                        {tag}
                    </li>
                ))}
            </ul>

            <div className="showcase__actions">
                <Link to={`/projetos/${project.slug}`} className="btn btn--primary">
                    <span>{t('work.readCase')}</span>
                    <ArrowRight size={16} className="btn__arrow" />
                </Link>
                {project.liveUrl && (
                    <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--secondary"
                    >
                        <span>{t('work.liveLabel')}</span>
                        <ArrowUpRight size={16} />
                    </a>
                )}
            </div>
        </div>
    </Reveal>
)

export default Projects
