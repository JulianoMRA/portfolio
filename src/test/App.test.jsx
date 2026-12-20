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

    it('renders Software Engineering Hero, curated projects, experience, and bilingual CV links', () => {
        renderApp()
        expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Software em produção/i)
        expect(screen.getAllByText('VanBijouxSys').length).toBeGreaterThan(0)
        expect(screen.getAllByText('Tally').length).toBeGreaterThan(0)
        expect(screen.getAllByText('Coup Online').length).toBeGreaterThan(0)
        expect(screen.queryByText('ig-following-cleaner')).not.toBeInTheDocument()
        expect(screen.getByText(/LSBD \(Laboratório de Sistemas/i)).toBeInTheDocument()
        expect(screen.getByText(/26-CTFL-16566-BR/i)).toBeInTheDocument()
        expect(screen.getByAltText('Juliano Alencar')).toBeInTheDocument()

        const devLink = screen.getByRole('link', { name: /Baixar currículo Dev/i })
        const qaLink = screen.getByRole('link', { name: /Currículo QA & Automação/i })
        expect(devLink).toHaveAttribute('href', '/curriculo-dev-pt.pdf')
        expect(qaLink).toHaveAttribute('href', '/curriculo-qa-pt.pdf')
    })

    it('switches language live between PT and EN, updating CV hrefs and persisting preference', async () => {
        const user = userEvent.setup()
        renderApp()

        await user.click(screen.getByRole('button', { name: /Mudar idioma para inglês/i }))
        expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Production software/i)
        expect(localStorage.getItem('language')).toBe('en')

        const devLinkEn = screen.getByRole('link', { name: /Download Dev resume/i })
        const qaLinkEn = screen.getByRole('link', { name: /QA & Test Automation resume/i })
        expect(devLinkEn).toHaveAttribute('href', '/curriculo-dev-en.pdf')
        expect(qaLinkEn).toHaveAttribute('href', '/curriculo-qa-en.pdf')
    })

    it('toggles Light and Dark theme and persists preference', async () => {
        const user = userEvent.setup()
        renderApp()

        await user.click(screen.getByRole('button', { name: /Ativar modo escuro/i }))
        expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
        expect(localStorage.getItem('theme')).toBe('dark')
    })

    it('renders dedicated Case Study routes including Coup Online and Tally', () => {
        renderApp(['/projetos/coup-online'])
        expect(screen.getByRole('heading', { level: 1, name: 'Coup Online' })).toBeInTheDocument()
        expect(
            screen.getByText(/Pipeline de CI no GitHub Actions com secretlint/i)
        ).toBeInTheDocument()
    })

    it('handles unknown or vault-only project slug gracefully', () => {
        renderApp(['/projetos/ig-following-cleaner'])
        expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
            /Estudo de caso não encontrado/i
        )
    })
})
