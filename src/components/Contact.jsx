import { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { CONTACT } from '../data/profile'
import { Reveal } from './MotionPrimitives'
import './Contact.css'

const Contact = () => {
    const { language, t, pick } = useLanguage()
    const [copied, setCopied] = useState(false)
    const devCvHref = CONTACT.cvFiles?.dev?.[language] || CONTACT.cvPath
    const qaCvHref = CONTACT.cvFiles?.qa?.[language] || CONTACT.cvPath

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(CONTACT.email)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch {
            // fallback ignored if clipboard blocked
        }
    }

    return (
        <section id="contact" className="section section--bordered contact">
            <div className="container">
                <Reveal className="contact-band">
                    <div className="contact-band__main">
                        <h2 className="section-title contact-band__title">
                            {t('contact.titleA')} {t('contact.titleAccent')}
                        </h2>
                        <p className="contact-band__lead">{t('contact.lead')}</p>

                        <div className="contact-band__email-row">
                            <a href={`mailto:${CONTACT.email}`} className="contact-band__email">
                                {CONTACT.email}
                            </a>
                            <button
                                type="button"
                                className={`btn ${copied ? 'btn--primary' : 'btn--secondary'}`}
                                onClick={handleCopy}
                            >
                                {copied ? t('contact.copied') : t('contact.copyEmail')}
                            </button>
                        </div>

                        <p className="contact-band__loc">{pick(CONTACT.location)}</p>
                    </div>

                    <aside className="contact-band__aside">
                        <h3 className="contact-band__aside-label">{t('contact.channels')}</h3>
                        <ul className="contact-links">
                            <li>
                                <a
                                    href={CONTACT.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="contact-link"
                                >
                                    <strong>LinkedIn</strong>
                                    <span>linkedin.com/in/julianomra</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href={CONTACT.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="contact-link"
                                >
                                    <strong>GitHub</strong>
                                    <span>github.com/JulianoMRA</span>
                                </a>
                            </li>
                            <li>
                                <a href={devCvHref} download className="contact-link">
                                    <strong>{t('contact.downloadCv')}</strong>
                                    <span>{t('contact.cvNote')}</span>
                                </a>
                            </li>
                            <li>
                                <a href={qaCvHref} download className="contact-link">
                                    <strong>{t('contact.downloadCvQa')}</strong>
                                    <span>{t('contact.cvQaNote')}</span>
                                </a>
                            </li>
                        </ul>
                    </aside>
                </Reveal>
            </div>
        </section>
    )
}

export default Contact
