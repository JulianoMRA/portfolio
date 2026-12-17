import { defineConfig } from '@playwright/test'

const PORT = 4173

export default defineConfig({
    testDir: './e2e',
    fullyParallel: true,
    forbidOnly: Boolean(process.env.CI),
    retries: 0,
    reporter: 'list',
    use: {
        baseURL: `http://127.0.0.1:${PORT}`,
        channel: 'chrome',
        locale: 'pt-BR',
    },
    webServer: {
        command: `node ./node_modules/vite/bin/vite.js preview --port ${PORT} --host 127.0.0.1 --strictPort`,
        url: `http://127.0.0.1:${PORT}`,
        reuseExistingServer: !process.env.CI,
        timeout: 30_000,
    },
})
