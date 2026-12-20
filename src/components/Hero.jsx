import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowDownRight, ArrowRight, ArrowUpRight, FileText } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { useTheme } from '../contexts/ThemeContext'
import { CONTACT } from '../data/profile'
import { FEATURED_PROJECTS } from '../data/projects'
import { LineReveal } from './MotionPrimitives'
import { EASE_EDITORIAL } from '../lib/motion'
import './Hero.css'

const DECK_PROJECTS = FEATURED_PROJECTS.slice(0, 3)

const Hero = () => {
    const { language, t, pick } = useLanguage()
    const { theme } = useTheme()
    const devCvHref = CONTACT.cvFiles?.dev?.[language] || CONTACT.cvPath
    const [activeIdx, setActiveIdx] = useState(0)
    const [paused, setPaused] = useState(false)

    useEffect(() => {
        if (paused) return undefined
        const timer = setInterval(() => {
            setActiveIdx((prev) => (prev + 1) % DECK_PROJECTS.length)
        }, 5600)
        return () => clearInterval(timer)
    }, [paused])

    const current = DECK_PROJECTS[activeIdx]
    const previewSrc =
        theme === 'dark' && current.coverDark ? current.coverDark : current.coverLight

    return (
        <section id="top" className="hero">
            <div className="hero__ambient" aria-hidden="true" />

            <div className="container hero__layout">
                <div className="hero__copy">
                    <motion.span
                        className="eyebrow"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
                    >
                        {t('hero.eyebrow')}
                    </motion.span>

                    <h1 className="hero__headline display-serif">
                        <LineReveal delay={0.08}>{t('hero.headlineA')}</LineReveal>
                        <LineReveal delay={0.18}>
                            <em>{t('hero.headlineAccent')}</em> {t('hero.headlineB')}
                        </LineReveal>
                    </h1>

                    <motion.p
                        className="hero__lead"
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.68, delay: 0.3, ease: EASE_EDITORIAL }}
                    >
                        {t('hero.lead')}
                    </motion.p>

                    <motion.div
                        className="hero__actions"
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.68, delay: 0.4, ease: EASE_EDITORIAL }}
                    >
                        <a href="#work" className="btn btn--primary">
                            <span>{t('hero.ctaWork')}</span>
                            <ArrowDownRight size={17} className="btn__arrow" />
                        </a>
                        <a href="#contact" className="btn btn--secondary">
                            <span>{t('hero.ctaContact')}</span>
                        </a>
                        <a href={devCvHref} download className="btn btn--ghost">
                            <FileText size={16} />
                            <span>{t('hero.ctaCv')}</span>
                        </a>
                    </motion.div>

                    <motion.dl
                        className="hero__meta"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.72, delay: 0.52, ease: EASE_EDITORIAL }}
                    >
                        <div className="hero__meta-col">
                            <dt>{t('hero.metaRoleLabel')}</dt>
                            <dd>{t('hero.metaRoleValue')}</dd>
                        </div>
                        <div className="hero__meta-col">
                            <dt>{t('hero.metaFocusLabel')}</dt>
                            <dd>{t('hero.metaFocusValue')}</dd>
                        </div>
                        <div className="hero__meta-col">
                            <dt>{t('hero.metaLocationLabel')}</dt>
                            <dd>{t('hero.metaLocationValue')}</dd>
                        </div>
                    </motion.dl>
                </div>

                <motion.div
                    className="hero-deck"
                    initial={{ opacity: 0, y: 28, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.85, delay: 0.22, ease: EASE_EDITORIAL }}
                    onMouseEnter={() => setPaused(true)}
                    onMouseLeave={() => setPaused(false)}
                    onFocus={() => setPaused(true)}
                    onBlur={() => setPaused(false)}
                >
                    <div className="hero-deck__head">
                        <span className="hero-deck__kicker">{t('hero.deckHint')}</span>
                        <span className="hero-deck__counter tnum">
                            0{activeIdx + 1} / 0{DECK_PROJECTS.length}
                        </span>
                    </div>

                    <Link
                        to={`/projetos/${current.slug}`}
                        className="hero-deck__card"
                        aria-label={`${pick(current.title)}: ${t('hero.deckOpen')}`}
                    >
                        <div className="hero-deck__stage">
                            <AnimatePresence initial={false}>
                                <motion.div
                                    key={`${current.slug}-${theme}`}
                                    className="hero-deck__frame"
                                    initial={{ opacity: 0, scale: 1.015 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.99 }}
                                    transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                                >
                                    <img src={previewSrc} alt={pick(current.coverAlt)} />
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        <div className="hero-deck__footer">
                            <div className="hero-deck__info">
                                <div className="hero-deck__title-row">
                                    <strong>{pick(current.title)}</strong>
                                    <span className="chip chip--mono">{current.version}</span>
                                </div>
                                <span className="hero-deck__metric tnum">
                                    {current.metrics[0].value} {pick(current.metrics[0].label)} ·{' '}
                                    {current.metrics[1].value} {pick(current.metrics[1].label)}
                                </span>
                            </div>
                            <span className="hero-deck__cta">
                                <ArrowUpRight size={18} />
                            </span>
                        </div>
                    </Link>

                    <div className="hero-deck__tabs" role="tablist" aria-label={t('hero.deckHint')}>
                        {DECK_PROJECTS.map((proj, index) => {
                            const active = index === activeIdx
                            return (
                                <button
                                    key={proj.slug}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    className={`hero-deck__tab ${active ? 'is-active' : ''}`}
                                    onClick={() => setActiveIdx(index)}
                                >
                                    <span className="hero-deck__tab-name">
                                        {proj.slug === 'selvagem' ? 'Selvagem' : pick(proj.title)}
                                    </span>
                                    <span className="hero-deck__tab-bar">
                                        {active && (
                                            <motion.span
                                                key={`bar-${activeIdx}-${paused}`}
                                                className="hero-deck__tab-fill"
                                                initial={{ scaleX: 0 }}
                                                animate={{ scaleX: paused ? 0.4 : 1 }}
                                                transition={{
                                                    duration: paused ? 0.3 : 5.6,
                                                    ease: 'linear',
                                                }}
                                            />
                                        )}
                                    </span>
                                </button>
                            )
                        })}
                    </div>

                    <Link to={`/projetos/${current.slug}`} className="hero-deck__direct">
                        <span>{t('hero.deckOpen')}</span>
                        <ArrowRight size={14} />
                    </Link>
                </motion.div>
            </div>
        </section>
    )
}

export default Hero
