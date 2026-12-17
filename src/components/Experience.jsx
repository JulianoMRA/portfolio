import { Check } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { EXPERIENCES } from '../data/profile'
import { Reveal } from './MotionPrimitives'
import './Experience.css'

const Experience = () => {
    const { t, pick } = useLanguage()

    return (
        <section id="experience" className="section section--bordered exp">
            <div className="container">
                <Reveal className="section-header">
                    <span className="eyebrow">{t('experience.eyebrow')}</span>
                    <h2 className="section-title">
                        {t('experience.titleA')} <em>{t('experience.titleAccent')}</em>
                    </h2>
                    <p className="section-lead">{t('experience.lead')}</p>
                </Reveal>

                <div className="exp__timeline">
                    {EXPERIENCES.map((exp, idx) => (
                        <Reveal
                            key={exp.id}
                            as="article"
                            delay={idx * 0.07}
                            className={`exp-card ${exp.current ? 'is-current' : ''}`}
                        >
                            <div className="exp-card__aside">
                                <span className="exp-card__period tnum">{pick(exp.period)}</span>
                                <span className="exp-card__loc">{pick(exp.location)}</span>
                                {exp.current && (
                                    <span className="chip chip--accent exp-card__badge">
                                        {t('experience.current')} · {exp.client}
                                    </span>
                                )}
                            </div>

                            <div className="exp-card__body">
                                <div className="exp-card__head">
                                    <h3 className="exp-card__role">{pick(exp.role)}</h3>
                                    <p className="exp-card__org">{pick(exp.organization)}</p>
                                </div>

                                <p className="exp-card__summary">{pick(exp.summary)}</p>

                                <ul className="exp-card__list">
                                    {pick(exp.highlights).map((item, i) => (
                                        <li key={i} className="exp-card__item">
                                            <span className="exp-card__check" aria-hidden="true">
                                                <Check size={14} strokeWidth={2.4} />
                                            </span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>

                                <ul className="exp-card__tags">
                                    {exp.tags.map((tag) => (
                                        <li key={tag} className="chip">
                                            {tag}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Experience
