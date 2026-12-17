import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { UI } from '../data/ui'

const LanguageContext = createContext(null)

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => {
    const context = useContext(LanguageContext)
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider')
    }
    return context
}

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState(() => {
        try {
            const saved = localStorage.getItem('language')
            return saved === 'en' || saved === 'pt' ? saved : 'pt'
        } catch {
            return 'pt'
        }
    })

    useEffect(() => {
        document.documentElement.setAttribute('lang', language === 'pt' ? 'pt-BR' : 'en')
        try {
            localStorage.setItem('language', language)
        } catch {
            // ignore storage errors
        }
    }, [language])

    const toggleLanguage = useCallback(() => {
        setLanguage((prev) => (prev === 'pt' ? 'en' : 'pt'))
    }, [])

    const t = useCallback(
        (key) => {
            const keys = key.split('.')
            let value = UI[language]
            for (const k of keys) value = value?.[k]
            return value ?? key
        },
        [language]
    )

    const pick = useCallback(
        (localized) => {
            if (localized == null) return ''
            if (typeof localized === 'string' || Array.isArray(localized)) return localized
            return localized[language] ?? localized.pt ?? localized.en ?? ''
        },
        [language]
    )

    return (
        <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t, pick }}>
            {children}
        </LanguageContext.Provider>
    )
}

export default LanguageContext
