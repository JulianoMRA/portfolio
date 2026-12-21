import { useLanguage } from '../contexts/LanguageContext'
import { CREDENTIALS, PILLARS, TOOLBOX } from '../data/profile'
import { Reveal } from './MotionPrimitives'
import './Capabilities.css'

const Capabilities = () => {
    const { t, pick } = useLanguage()

    return (
        <section id="capabilities" className="section section--bordered cap">
            <div className="container">
                <Reveal className="section-header">
                    <h2 className="section-title">
                        {t('capabilities.titleA')} {t('capabilities.titleAccent')}
                    </h2>
                    <p className="section-lead">{t('capabilities.lead')}</p>
                </Reveal>

                <div className="cap__spec">
                    {PILLARS.map((pillar, idx) => (
                        <Reveal key={pillar.id} delay={idx * 0.05} className="spec-row">
                            <h3 className="spec-row__title">{pick(pillar.title)}</h3>
                            <p className="spec-row__desc">{pick(pillar.description)}</p>
                            <ul className="spec-row__list">
                                {pick(pillar.items).map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </Reveal>
                    ))}
                </div>

                <div className="cap__lower">
                    <Reveal className="cap__block">
                        <h3 className="cap__subhead">{t('capabilities.toolboxTitle')}</h3>
                        <dl className="toolbox">
                            {TOOLBOX.map((group, idx) => (
                                <div key={idx} className="toolbox__row">
                                    <dt className="toolbox__label">{pick(group.group)}</dt>
                                    <dd className="toolbox__items">{group.items.join(' · ')}</dd>
                                </div>
                            ))}
                        </dl>
                    </Reveal>

                    <Reveal delay={0.08} className="cap__block">
                        <h3 className="cap__subhead">{t('capabilities.educationTitle')}</h3>
                        <div className="credentials">
                            {CREDENTIALS.map((cred) => {
                                const isCert = cred.id === 'istqb-ctfl'
                                return (
                                    <div key={cred.id} className="credential">
                                        <div className="credential__meta">
                                            <span className="credential__kind">{pick(cred.kind)}</span>
                                            <span className="credential__period tnum">
                                                {pick(cred.period)}
                                            </span>
                                            {isCert && (
                                                <span className="credential__status">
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
                                                className="text-link credential__link"
                                            >
                                                {t('capabilities.viewCredential')}
                                            </a>
                                        )}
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
