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
                    <h2 className="section-title">
                        {t('experience.titleA')} {t('experience.titleAccent')}
                    </h2>
                    <p className="section-lead">{t('experience.lead')}</p>
                </Reveal>

                <div className="exp__ledger">
                    {EXPERIENCES.map((exp, idx) => (
                        <Reveal
                            key={exp.id}
                            as="article"
                            delay={idx * 0.05}
                            className={`exp-row ${exp.current ? 'is-current' : ''}`}
                        >
                            <div className="exp-row__aside">
                                <span className="exp-row__period tnum">{pick(exp.period)}</span>
                                <span className="exp-row__loc">{pick(exp.location)}</span>
                                {exp.current && (
                                    <span className="exp-row__status">
                                        {t('experience.current')} · {exp.client}
                                    </span>
                                )}
                            </div>

                            <div className="exp-row__body">
                                <div className="exp-row__head">
                                    <h3 className="exp-row__role">{pick(exp.role)}</h3>
                                    <p className="exp-row__org">{pick(exp.organization)}</p>
                                </div>

                                <p className="exp-row__summary">{pick(exp.summary)}</p>

                                <ul className="exp-row__list">
                                    {pick(exp.highlights).map((item, i) => (
                                        <li key={i} className="exp-row__item">
                                            {item}
                                        </li>
                                    ))}
                                </ul>

                                <p className="exp-row__tags">{exp.tags.join(' · ')}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Experience
