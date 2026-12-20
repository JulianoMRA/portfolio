import { useState } from 'react'
import { ArrowUpRight, Check, Copy, FileText, Mail } from 'lucide-react'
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
                <Reveal className="contact-panel">
                    <div className="contact-panel__main">
                        <span className="eyebrow">{t('contact.eyebrow')}</span>
                        <h2 className="section-title contact-panel__title">
                            {t('contact.titleA')} <em>{t('contact.titleAccent')}</em>
                        </h2>
                        <p className="section-lead">{t('contact.lead')}</p>

                        <div className="contact-panel__email-row">
                            <a href={`mailto:${CONTACT.email}`} className="contact-panel__email">
                                <Mail size={18} />
                                <span>{CONTACT.email}</span>
                            </a>
                            <button
                                type="button"
                                className={`btn ${copied ? 'btn--primary' : 'btn--secondary'}`}
                                onClick={handleCopy}
                            >
                                {copied ? <Check size={16} /> : <Copy size={16} />}
                                <span>{copied ? t('contact.copied') : t('contact.copyEmail')}</span>
                            </button>
                        </div>
                    </div>

                    <aside className="contact-panel__aside">
                        <span className="contact-panel__aside-label">{t('contact.channels')}</span>
                        <ul className="contact-links">
                            <li>
                                <a
                                    href={CONTACT.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="contact-link"
                                >
                                    <div>
                                        <strong>LinkedIn</strong>
                                        <span>linkedin.com/in/julianomra</span>
                                    </div>
                                    <ArrowUpRight size={17} />
                                </a>
                            </li>
                            <li>
                                <a
                                    href={CONTACT.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="contact-link"
                                >
                                    <div>
                                        <strong>GitHub</strong>
                                        <span>github.com/JulianoMRA</span>
                                    </div>
                                    <ArrowUpRight size={17} />
                                </a>
                            </li>
                            <li>
                                <a href={devCvHref} download className="contact-link">
                                    <div>
                                        <strong>{t('contact.downloadCv')}</strong>
                                        <span>{t('contact.cvNote')}</span>
                                    </div>
                                    <FileText size={17} />
                                </a>
                            </li>
                            <li>
                                <a href={qaCvHref} download className="contact-link contact-link--subtle">
                                    <div>
                                        <strong>{t('contact.downloadCvQa')}</strong>
                                        <span>{t('contact.cvQaNote')}</span>
                                    </div>
                                    <FileText size={17} />
                                </a>
                            </li>
                        </ul>
                        <p className="contact-panel__loc">{pick(CONTACT.location)}</p>
                    </aside>
                </Reveal>
            </div>
        </section>
    )
}

export default Contact
