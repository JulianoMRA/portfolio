import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { CONTACT } from '../data/profile'
import './Footer.css'

const Footer = () => {
    const { t } = useLanguage()

    return (
        <footer className="site-footer">
            <div className="container site-footer__inner">
                <div className="site-footer__colophon">
                    <p>{t('footer.colophon')}</p>
                    <Link to="/projetos/portfolio" className="site-footer__case">
                        <span>{t('footer.caseLink')}</span>
                        <ArrowUpRight size={14} />
                    </Link>
                </div>

                <div className="site-footer__bottom">
                    <span>
                        © 2026 {CONTACT.fullName} — {t('footer.rights')}
                    </span>
                    <span className="tnum">Instrument Serif · Plus Jakarta Sans · JetBrains Mono</span>
                </div>
            </div>
        </footer>
    )
}

export default Footer
