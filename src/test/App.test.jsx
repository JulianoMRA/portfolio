import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'
import { LanguageProvider } from '../contexts/LanguageContext'
import { ThemeProvider } from '../contexts/ThemeContext'

function renderApp(initialEntries = ['/']) {
    return render(
        <MemoryRouter initialEntries={initialEntries}>
            <ThemeProvider>
                <LanguageProvider>
                    <App />
                </LanguageProvider>
            </ThemeProvider>
        </MemoryRouter>
    )
}

describe('Portfolio application', () => {
    beforeEach(() => {
        localStorage.clear()
        document.documentElement.setAttribute('data-theme', 'light')
    })

    it('renders Hero, curated projects, experience, and portrait about section', () => {
        renderApp()
        expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Qualidade não é/i)
        expect(screen.getAllByText('Tally').length).toBeGreaterThan(0)
        expect(screen.getByText(/LSBD — Laboratório de Sistemas/i)).toBeInTheDocument()
        expect(screen.getByAltText('Juliano Alencar')).toBeInTheDocument()
    })

    it('switches language live between PT and EN and persists preference', async () => {
        const user = userEvent.setup()
        renderApp()

        await user.click(screen.getByRole('button', { name: /Mudar idioma para inglês/i }))
        expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Quality is not/i)
        expect(localStorage.getItem('language')).toBe('en')
    })

    it('toggles Light and Dark theme and persists preference', async () => {
        const user = userEvent.setup()
        renderApp()

        await user.click(screen.getByRole('button', { name: /Ativar modo escuro/i }))
        expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
        expect(localStorage.getItem('theme')).toBe('dark')
    })

    it('renders dedicated Case Study route with real QA strategy', () => {
        renderApp(['/projetos/tally'])
        expect(screen.getByRole('heading', { level: 1, name: 'Tally' })).toBeInTheDocument()
        expect(screen.getByText(/94% em Mutation Testing com Stryker/i)).toBeInTheDocument()
        expect(screen.getByRole('link', { name: /Todos os projetos/i })).toBeInTheDocument()
    })

    it('handles unknown project slug gracefully', () => {
        renderApp(['/projetos/inexistente'])
        expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Estudo de caso não encontrado/i)
    })
})
