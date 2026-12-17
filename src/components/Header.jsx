import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, Menu, Moon, Sun, X } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { useTheme } from '../contexts/ThemeContext'
import { EASE_EDITORIAL } from '../lib/motion'
import './Header.css'

const NAV_ITEMS = [
    { id: 'work', key: 'nav.work' },
    { id: 'experience', key: 'nav.experience' },
    { id: 'capabilities', key: 'nav.capabilities' },
    { id: 'about', key: 'nav.about' },
    { id: 'contact', key: 'nav.contact' },
]

const Header = ({ activeSection }) => {
    const { language, toggleLanguage, t } = useLanguage()
    const { theme, toggleTheme } = useTheme()
    const [scrolled, setScrolled] = useState(false)
    const [openForPath, setOpenForPath] = useState(null)
    const location = useLocation()
    const navigate = useNavigate()
    const isHome = location.pathname === '/'
    const mobileOpen = openForPath === location.pathname

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 18)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const handleSectionClick = (e, sectionId) => {
        e.preventDefault()
        setOpenForPath(null)
        if (isHome) {
            const el = document.getElementById(sectionId)
            if (el) {
                el.scrollIntoView({ behavior: 'smooth' })
                window.history.replaceState(null, '', `#${sectionId}`)
            }
            return
        }
        navigate(`/#${sectionId}`)
    }

    return (
        <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
            <div className="container site-header__inner">
                <Link
                    to="/"
                    className="site-header__brand"
                    onClick={() => {
                        if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                >
                    <span className="site-header__brand-name">
                        Juliano <em>Alencar</em>
                    </span>
                </Link>

                <nav className="site-header__nav" aria-label="Principal">
                    {isHome ? (
                        NAV_ITEMS.map((item) => {
                            const isActive = activeSection === item.id
                            return (
                                <a
                                    key={item.id}
                                    href={`#${item.id}`}
                                    onClick={(e) => handleSectionClick(e, item.id)}
                                    className={`site-header__link ${isActive ? 'is-active' : ''}`}
                                >
                                    <span>{t(item.key)}</span>
                                    {isActive && (
                                        <motion.span
                                            layoutId="nav-active-pill"
                                            className="site-header__pill"
                                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                        />
                                    )}
                                </a>
                            )
                        })
                    ) : (
                        <Link to="/" className="site-header__back">
                            <ArrowLeft size={15} strokeWidth={2} />
                            <span>{t('nav.backHome')}</span>
                        </Link>
                    )}
                </nav>

                <div className="site-header__tools">
                    <button
                        type="button"
                        className="lang-switch"
                        onClick={toggleLanguage}
                        aria-label={t('nav.langSwitch')}
                    >
                        <span className={`lang-switch__opt ${language === 'pt' ? 'is-active' : ''}`}>
                            PT
                            {language === 'pt' && (
                                <motion.span
                                    layoutId="lang-thumb"
                                    className="lang-switch__thumb"
                                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                />
                            )}
                        </span>
                        <span className={`lang-switch__opt ${language === 'en' ? 'is-active' : ''}`}>
                            EN
                            {language === 'en' && (
                                <motion.span
                                    layoutId="lang-thumb"
                                    className="lang-switch__thumb"
                                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                />
                            )}
                        </span>
                    </button>

                    <button
                        type="button"
                        className="theme-btn"
                        onClick={toggleTheme}
                        aria-label={theme === 'dark' ? t('nav.themeToLight') : t('nav.themeToDark')}
                    >
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.span
                                key={theme}
                                className="theme-btn__icon"
                                initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
                                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                                exit={{ rotate: 45, opacity: 0, scale: 0.7 }}
                                transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                            >
                                {theme === 'dark' ? <Sun size={16} strokeWidth={1.9} /> : <Moon size={16} strokeWidth={1.9} />}
                            </motion.span>
                        </AnimatePresence>
                    </button>

                    <button
                        type="button"
                        className="mobile-toggle"
                        onClick={() => setOpenForPath((prev) => (prev === location.pathname ? null : location.pathname))}
                        aria-expanded={mobileOpen}
                        aria-label={mobileOpen ? t('nav.menuClose') : t('nav.menuOpen')}
                    >
                        {mobileOpen ? <X size={19} /> : <Menu size={19} />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        className="mobile-drawer"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                    >
                        <div className="container mobile-drawer__list">
                            {NAV_ITEMS.map((item) => (
                                <a
                                    key={item.id}
                                    href={`#${item.id}`}
                                    onClick={(e) => handleSectionClick(e, item.id)}
                                    className="mobile-drawer__link"
                                >
                                    {t(item.key)}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}

export default Header
