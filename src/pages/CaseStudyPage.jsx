import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Moon, Sun, X } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { useTheme } from '../contexts/ThemeContext'
import { getProjectBySlug, PROJECTS } from '../data/projects'
import DeviceFrame from '../components/DeviceFrame'
import { Reveal } from '../components/MotionPrimitives'
import { EASE_EDITORIAL } from '../lib/motion'
import './CaseStudyPage.css'

const CaseStudyPage = () => {
    const { slug } = useParams()
    const { t, pick } = useLanguage()
    const { theme } = useTheme()
    const project = getProjectBySlug(slug)
    const [galleryThemeOverride, setGalleryThemeOverride] = useState(null)
    const [lightbox, setLightbox] = useState(null)
    const galleryTheme = galleryThemeOverride ?? theme

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' })
    }, [slug])

    useEffect(() => {
        if (!lightbox) return undefined
        const onKey = (e) => {
            if (e.key === 'Escape') setLightbox(null)
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [lightbox])

    if (!project) {
        return (
            <section className="case-empty">
                <div className="container container--narrow">
                    <h1 className="section-title">{t('caseStudy.notFoundTitle')}</h1>
                    <p className="section-lead">{t('caseStudy.notFoundLead')}</p>
                    <Link to="/#work" className="btn btn--primary">
                        {t('caseStudy.notFoundCta')}
                    </Link>
                </div>
            </section>
        )
    }

    const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug)
    const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length]
    const hasDualGallery = project.gallery.some(
        (item) => item.srcDark && item.srcDark !== item.srcLight
    )

    return (
        <motion.article
            className="case-page"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
        >
            <header className="case-hero">
                <div className="container">
                    <Link to="/#work" className="case-back text-link">
                        {t('caseStudy.back')}
                    </Link>

                    <p className="case-hero__meta">
                        <span>{pick(project.category)}</span>
                        <span className="tnum">{project.version}</span>
                        {project.visibility === 'private' && <span>{t('work.privateRepo')}</span>}
                    </p>

                    <h1 className="case-hero__title ts-title">{pick(project.title)}</h1>
                    <p className="case-hero__tagline">{pick(project.tagline)}</p>

                    <div className="case-hero__links">
                        {project.liveUrl && (
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn--primary"
                            >
                                {t('caseStudy.visitLive')}
                            </a>
                        )}
                        {project.github && (
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`btn ${project.liveUrl ? 'btn--secondary' : 'btn--primary'}`}
                            >
                                {t('caseStudy.viewGithub')}
                            </a>
                        )}
                    </div>

                    <div className="case-hero__stage">
                        <DeviceFrame project={project} />
                    </div>

                    <dl className="case-facts">
                        <div className="case-facts__item">
                            <dt>{t('caseStudy.role')}</dt>
                            <dd>{pick(project.role)}</dd>
                        </div>
                        <div className="case-facts__item">
                            <dt>{t('caseStudy.period')}</dt>
                            <dd>{pick(project.period)}</dd>
                        </div>
                        <div className="case-facts__item">
                            <dt>{t('caseStudy.status')}</dt>
                            <dd>{pick(project.status)}</dd>
                        </div>
                        <div className="case-facts__item">
                            <dt>{t('caseStudy.stack')}</dt>
                            <dd>{project.tags.join(' · ')}</dd>
                        </div>
                    </dl>

                    {project.visibility === 'private' && (
                        <p className="case-notice">{t('caseStudy.privateNotice')}</p>
                    )}
                </div>
            </header>

            <section className="case-metrics-band">
                <div className="container">
                    <dl className="case-metrics">
                        {project.metrics.map((metric, idx) => (
                            <div key={idx} className="case-metric">
                                <dt className="tnum">{metric.value}</dt>
                                <dd>{pick(metric.label)}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            <div className="container case-body">
                <Reveal className="case-section case-section--narrow">
                    <h2 className="case-section__title">{t('caseStudy.overview')}</h2>
                    <div className="case-prose">
                        {pick(project.story.overview).map((p, idx) => (
                            <p key={idx}>{p}</p>
                        ))}
                    </div>
                </Reveal>

                <Reveal className="case-section case-section--narrow">
                    <h2 className="case-section__title">{t('caseStudy.architecture')}</h2>
                    <ul className="arch-list">
                        {pick(project.story.architecture).map((item, idx) => (
                            <li key={idx}>{item}</li>
                        ))}
                    </ul>
                </Reveal>

                <Reveal className="case-section">
                    <h2 className="case-section__title">{t('caseStudy.qaStrategy')}</h2>

                    <div className="qa-ledger">
                        {pick(project.story.qaHighlights).map((item, idx) => (
                            <div key={idx} className="qa-row">
                                <h3 className="qa-row__title">{item.title}</h3>
                                <p className="qa-row__body">{item.body}</p>
                            </div>
                        ))}
                    </div>
                </Reveal>

                {project.gallery.length > 0 && (
                    <Reveal className="case-section">
                        <div className="case-gallery__head">
                            <h2 className="case-section__title">{t('caseStudy.gallery')}</h2>
                            {hasDualGallery && (
                                <button
                                    type="button"
                                    className="btn btn--secondary case-gallery__toggle"
                                    onClick={() =>
                                        setGalleryThemeOverride((prev) =>
                                            (prev ?? theme) === 'dark' ? 'light' : 'dark'
                                        )
                                    }
                                >
                                    {galleryTheme === 'dark' ? (
                                        <Sun size={15} />
                                    ) : (
                                        <Moon size={15} />
                                    )}
                                    <span>{t('caseStudy.galleryDarkHint')}</span>
                                </button>
                            )}
                        </div>

                        <div className="case-gallery">
                            {project.gallery.map((item, idx) => {
                                const src =
                                    galleryTheme === 'dark' && item.srcDark
                                        ? item.srcDark
                                        : item.srcLight
                                const caption = pick(item.caption)
                                return (
                                    <figure key={idx} className="gallery-shot">
                                        <button
                                            type="button"
                                            className="gallery-shot__trigger"
                                            onClick={() => setLightbox({ src, caption })}
                                            aria-label={caption}
                                        >
                                            <img src={src} alt={caption} loading="lazy" />
                                        </button>
                                        <figcaption>{caption}</figcaption>
                                    </figure>
                                )
                            })}
                        </div>
                    </Reveal>
                )}

                <Reveal className="case-next">
                    <span className="case-next__label">{t('caseStudy.nextProject')}</span>
                    <Link to={`/projetos/${nextProject.slug}`} className="case-next__link">
                        <span className="case-next__title">{pick(nextProject.title)}</span>
                    </Link>
                    <p className="case-next__tagline">{pick(nextProject.tagline)}</p>
                </Reveal>
            </div>

            <AnimatePresence>
                {lightbox && (
                    <motion.div
                        className="lightbox"
                        role="dialog"
                        aria-modal="true"
                        aria-label={lightbox.caption}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setLightbox(null)}
                    >
                        <motion.div
                            className="lightbox__content"
                            initial={{ scale: 0.96, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.97, opacity: 0 }}
                            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                type="button"
                                className="lightbox__close"
                                onClick={() => setLightbox(null)}
                                aria-label="Fechar"
                            >
                                <X size={18} />
                            </button>
                            <img src={lightbox.src} alt={lightbox.caption} />
                            <p>{lightbox.caption}</p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.article>
    )
}

export default CaseStudyPage
