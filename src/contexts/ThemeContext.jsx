import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext(null)

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => {
    const ctx = useContext(ThemeContext)
    if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
    return ctx
}

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState(() => {
        try {
            const saved = localStorage.getItem('theme')
            return saved === 'dark' || saved === 'light' ? saved : 'light'
        } catch {
            return 'light'
        }
    })

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
        try {
            localStorage.setItem('theme', theme)
        } catch {
            // ignore storage errors
        }
    }, [theme])

    const toggleTheme = useCallback((event) => {
        const next = theme === 'dark' ? 'light' : 'dark'
        const prefersReduced =
            typeof window !== 'undefined' &&
            window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches

        if (
            prefersReduced ||
            typeof document === 'undefined' ||
            typeof document.startViewTransition !== 'function'
        ) {
            setTheme(next)
            return
        }

        const rect = event?.currentTarget?.getBoundingClientRect?.()
        const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 48
        const y = rect ? rect.top + rect.height / 2 : 36
        const maxRadius = Math.hypot(
            Math.max(x, window.innerWidth - x),
            Math.max(y, window.innerHeight - y)
        )

        const root = document.documentElement
        root.style.setProperty('--theme-x', `${x}px`)
        root.style.setProperty('--theme-y', `${y}px`)
        root.style.setProperty('--theme-r', `${maxRadius}px`)

        document.startViewTransition(() => {
            root.setAttribute('data-theme', next)
            setTheme(next)
        })
    }, [theme])

    return (
        <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}
