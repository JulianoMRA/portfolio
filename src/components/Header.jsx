import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, Moon, Sun, X } from 'lucide-react'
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
        const onScroll = () => setScrolled(window.scrollY > 12)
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
                    rel="home"
                    className="site-header__brand"
                    onClick={() => {
                        if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                >
                    Juliano Alencar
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
                                    {t(item.key)}
                                </a>
                            )
                        })
                    ) : (
                        <Link to="/" className="site-header__link is-active">
                            {t('nav.backHome')}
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
                        <span className={language === 'pt' ? 'is-active' : ''}>PT</span>
                        <span aria-hidden="true">/</span>
                        <span className={language === 'en' ? 'is-active' : ''}>EN</span>
                    </button>

                    <button
                        type="button"
                        className="theme-btn"
                        onClick={toggleTheme}
                        aria-label={theme === 'dark' ? t('nav.themeToLight') : t('nav.themeToDark')}
                    >
                        {theme === 'dark' ? (
                            <Sun size={16} strokeWidth={1.8} />
                        ) : (
                            <Moon size={16} strokeWidth={1.8} />
                        )}
                    </button>

                    <button
                        type="button"
                        className="mobile-toggle"
                        onClick={() =>
                            setOpenForPath((prev) =>
                                prev === location.pathname ? null : location.pathname
                            )
                        }
                        aria-expanded={mobileOpen}
                        aria-label={mobileOpen ? t('nav.menuClose') : t('nav.menuOpen')}
                    >
                        {mobileOpen ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        className="mobile-drawer"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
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
