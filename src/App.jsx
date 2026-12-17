import { useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'motion/react'
import { Analytics } from '@vercel/analytics/react'
import { useLanguage } from './contexts/LanguageContext'
import ScrollProgress from './components/ScrollProgress'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import CaseStudyPage from './pages/CaseStudyPage'

const IS_DEPLOYED =
    import.meta.env.PROD &&
    typeof window !== 'undefined' &&
    window.location.hostname !== 'localhost' &&
    window.location.hostname !== '127.0.0.1'

function App() {
    const [activeSection, setActiveSection] = useState('work')
    const { t } = useLanguage()
    const location = useLocation()

    return (
        <MotionConfig reducedMotion="user">
            <a href="#main-content" className="skip-link">
                {t('skip')}
            </a>
            <ScrollProgress />
            <Header activeSection={activeSection} />
            <main id="main-content">
                <AnimatePresence mode="wait">
                    <Routes location={location} key={location.pathname}>
                        <Route path="/" element={<HomePage onActiveSection={setActiveSection} />} />
                        <Route path="/projetos/:slug" element={<CaseStudyPage />} />
                        <Route path="*" element={<HomePage onActiveSection={setActiveSection} />} />
                    </Routes>
                </AnimatePresence>
            </main>
            <Footer />
            {IS_DEPLOYED && <Analytics />}
        </MotionConfig>
    )
}

export default App
