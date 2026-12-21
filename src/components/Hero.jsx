import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { useLanguage } from '../contexts/LanguageContext'
import { useTheme } from '../contexts/ThemeContext'
import { CONTACT } from '../data/profile'
import { FEATURED_PROJECTS } from '../data/projects'
import { EASE_EDITORIAL } from '../lib/motion'
import './Hero.css'

const PINBOARD_WORKS = FEATURED_PROJECTS.slice(0, 4)

const Hero = () => {
    const { language, t, pick } = useLanguage()
    const { theme } = useTheme()
    const devCvHref = CONTACT.cvFiles?.dev?.[language] || CONTACT.cvPath
    const [activeIdx, setActiveIdx] = useState(0)

    const current = PINBOARD_WORKS[activeIdx]
    const getThumbSrc = (proj) => (theme === 'dark' && proj.coverDark ? proj.coverDark : proj.coverLight)
    const previewSrc = getThumbSrc(current)

    return (
        <section id="top" className="ts-pinboard-wrap">
            <div className="container">
                <div className="ts-pinboard">
                    <div className="pinboard__quiet">
                        <p className="pinboard__role">
                            {t('hero.metaRoleValue')} · {t('hero.metaFocusValue')} · {t('hero.metaLocationValue')}
                        </p>
                        <div className="pinboard__actions">
                            <a href="#work" className="btn btn--primary">
                                {t('hero.ctaWork')}
                            </a>
                            <a href="#contact" className="btn btn--secondary">
                                {t('hero.ctaContact')}
                            </a>
                            <a href={devCvHref} download className="btn btn--ghost">
                                {t('hero.ctaCv')}
                            </a>
                        </div>
                    </div>

                    <div className="pinboard__other" role="tablist" aria-label={t('hero.deckHint')}>
                        {PINBOARD_WORKS.map((proj, index) => {
                            const active = index === activeIdx
                            const shortName = proj.slug === 'selvagem' ? 'Selvagem' : pick(proj.title)
                            return (
                                <button
                                    key={proj.slug}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    className={`pinboard__mini ${active ? 'is-active' : ''}`}
                                    onClick={() => setActiveIdx(index)}
                                >
                                    <span className="pinboard__mini-frame">
                                        <img src={getThumbSrc(proj)} alt={pick(proj.coverAlt)} />
                                    </span>
                                    <span className="pinboard__mini-label">{shortName}</span>
                                </button>
                            )
                        })}
                    </div>

                    <div className="pinboard__work">
                        <Link
                            to={`/projetos/${current.slug}`}
                            className="pinboard__piece"
                            aria-label={`${pick(current.title)}: ${t('hero.deckOpen')}`}
                        >
                            <div className="pinboard__stage">
                                <AnimatePresence mode="wait" initial={false}>
                                    <motion.img
                                        key={`${current.slug}-${theme}`}
                                        src={previewSrc}
                                        alt={pick(current.coverAlt)}
                                        className="pinboard__img"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                                    />
                                </AnimatePresence>
                            </div>
                        </Link>

                        <div className="pinboard__caption">
                            <div className="pinboard__caption-main">
                                <Link to={`/projetos/${current.slug}`} className="pinboard__work-title">
                                    {pick(current.title)}
                                </Link>
                                <span className="pinboard__work-fact tnum">
                                    {current.metrics[0].value} {pick(current.metrics[0].label)} ·{' '}
                                    {current.metrics[1].value} {pick(current.metrics[1].label)}
                                </span>
                            </div>
                            <Link to={`/projetos/${current.slug}`} className="text-link">
                                {t('hero.deckOpen')}
                            </Link>
                        </div>
                    </div>

                    <h1 className="pinboard__title ts-title">
                        {t('hero.headlineA')} {t('hero.headlineAccent')} {t('hero.headlineB')}
                    </h1>

                    <p className="pinboard__context">{t('hero.lead')}</p>
                </div>
            </div>
        </section>
    )
}

export default Hero
