import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test.describe('Portfolio E2E & WCAG Accessibility', () => {
    test('loads Home without console errors or horizontal overflow (desktop & mobile)', async ({ page }) => {
        const errors = []
        page.on('pageerror', (err) => errors.push(err.message))
        page.on('console', (msg) => {
            if (msg.type() !== 'error') return
            const url = msg.location()?.url || ''
            // Ignore offline Google Fonts CDN requests in sandboxed/air-gapped test environments
            if (url.includes('fonts.googleapis.com') || url.includes('fonts.gstatic.com')) return
            errors.push(`${msg.text()} (${url})`)
        })

        await page.setViewportSize({ width: 1440, height: 900 })
        await page.goto('/', { waitUntil: 'networkidle' })
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

        const desktopOverflow = await page.evaluate(
            () => document.documentElement.scrollWidth > document.documentElement.clientWidth
        )
        expect(desktopOverflow).toBe(false)

        await page.setViewportSize({ width: 390, height: 844 })
        await page.waitForTimeout(250)
        const mobileOverflow = await page.evaluate(
            () => document.documentElement.scrollWidth > document.documentElement.clientWidth
        )
        expect(mobileOverflow).toBe(false)
        expect(errors).toEqual([])
    })

    test('switches Light/Dark theme, toggles PT/EN, and opens Case Studies cleanly', async ({ page }) => {
        await page.setViewportSize({ width: 1440, height: 900 })
        await page.goto('/', { waitUntil: 'networkidle' })

        // Toggle dark mode
        await page.getByRole('button', { name: /Ativar modo escuro/i }).click()
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')

        // Toggle EN
        await page.getByRole('button', { name: /Mudar idioma para inglês/i }).click()
        await expect(page.getByRole('heading', { level: 1 })).toContainText('Production software')

        // Open Selvagem Case Study
        await page.goto('/projetos/selvagem', { waitUntil: 'networkidle' })
        await expect(page.getByRole('heading', { level: 1 })).toContainText('Atlética Selvagem')

        // Navigate to next Case Study (VanBijouxSys)
        await page.locator('.case-next__link').click()
        await expect(page).toHaveURL(/\/projetos\/van-bijoux/)
        await expect(page.getByRole('heading', { level: 1, name: 'VanBijouxSys' })).toBeVisible()
    })

    test('passes WCAG AA axe-core checks in both Light and Dark themes', async ({ page }) => {
        await page.setViewportSize({ width: 1440, height: 900 })
        await page.goto('/', { waitUntil: 'networkidle' })
        // Scroll through page so motion reveals settle before contrast check
        await page.evaluate(async () => {
            for (let y = 0; y <= document.body.scrollHeight; y += 500) {
                window.scrollTo(0, y)
                await new Promise((r) => setTimeout(r, 80))
            }
            window.scrollTo(0, 0)
        })
        await page.waitForTimeout(700)

        const lightScan = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
            .analyze()
        expect(lightScan.violations).toEqual([])

        await page.getByRole('button', { name: /Ativar modo escuro/i }).click()
        await page.waitForTimeout(700)

        const darkScan = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
            .analyze()
        expect(darkScan.violations).toEqual([])
    })
})
