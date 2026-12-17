import { ArrowUpRight, Award, Compass, GraduationCap, Layers, ShieldCheck } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { CREDENTIALS, PILLARS, TOOLBOX } from '../data/profile'
import { Reveal } from './MotionPrimitives'
import './Capabilities.css'

const ICONS = {
    compass: Compass,
    shield: ShieldCheck,
    layers: Layers,
}

const Capabilities = () => {
    const { t, pick } = useLanguage()

    return (
        <section id="capabilities" className="section section--bordered cap">
            <div className="container">
                <Reveal className="section-header">
                    <span className="eyebrow">{t('capabilities.eyebrow')}</span>
                    <h2 className="section-title">
                        {t('capabilities.titleA')} <em>{t('capabilities.titleAccent')}</em>
                    </h2>
                    <p className="section-lead">{t('capabilities.lead')}</p>
                </Reveal>

                <div className="cap__pillars">
                    {PILLARS.map((pillar, idx) => {
                        const Icon = ICONS[pillar.icon] || ShieldCheck
                        return (
                            <Reveal key={pillar.id} delay={idx * 0.08} className="pillar-card">
                                <div className="pillar-card__icon" aria-hidden="true">
                                    <Icon size={20} strokeWidth={1.8} />
                                </div>
                                <h3 className="pillar-card__title">{pick(pillar.title)}</h3>
                                <p className="pillar-card__desc">{pick(pillar.description)}</p>
                                <ul className="pillar-card__list">
                                    {pick(pillar.items).map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </Reveal>
                        )
                    })}
                </div>

                <div className="cap__lower">
                    <Reveal className="cap__block">
                        <h3 className="cap__subhead">{t('capabilities.toolboxTitle')}</h3>
                        <div className="toolbox">
                            {TOOLBOX.map((group, idx) => (
                                <div key={idx} className="toolbox__row">
                                    <span className="toolbox__label">{pick(group.group)}</span>
                                    <div className="toolbox__items">
                                        {group.items.map((item) => (
                                            <span key={item} className="chip">
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Reveal>

                    <Reveal delay={0.1} className="cap__block">
                        <h3 className="cap__subhead">{t('capabilities.educationTitle')}</h3>
                        <div className="credentials">
                            {CREDENTIALS.map((cred) => {
                                const isCert = cred.id === 'istqb-ctfl'
                                return (
                                    <div key={cred.id} className="credential">
                                        <div className="credential__icon" aria-hidden="true">
                                            {cred.id === 'ufc' ? (
                                                <GraduationCap size={18} strokeWidth={1.8} />
                                            ) : (
                                                <Award size={18} strokeWidth={1.8} />
                                            )}
                                        </div>
                                        <div className="credential__body">
                                            <div className="credential__meta">
                                                <span className="credential__kind">{pick(cred.kind)}</span>
                                                <span className="credential__period tnum">{pick(cred.period)}</span>
                                                {isCert && (
                                                    <span
                                                        className={`chip ${
                                                            cred.certified ? 'chip--accent' : ''
                                                        }`}
                                                    >
                                                        {cred.certified
                                                            ? t('capabilities.certified')
                                                            : t('capabilities.inProgress')}
                                                    </span>
                                                )}
                                            </div>
                                            <h4 className="credential__title">{pick(cred.title)}</h4>
                                            <p className="credential__issuer">{pick(cred.issuer)}</p>
                                            {cred.link && (
                                                <a
                                                    href={cred.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="credential__link"
                                                >
                                                    <span>{t('capabilities.viewCredential')}</span>
                                                    <ArrowUpRight size={14} />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    )
}

export default Capabilities
