import { defineConfig } from '@playwright/test'

const port = process.env.TEST_PORT || '48173'
const baseURL = 'http://127.0.0.1:' + port

export default defineConfig({
  testDir: './tests/browser',
  reporter: 'line',
  workers: 3,
  use: {
    baseURL,
    viewport: { width: 1366, height: 850 },
    reducedMotion: 'reduce',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: ['chromium', 'firefox', 'webkit'].map(browserName => ({
    name: browserName,
    use: { browserName },
  })),
  webServer: { command: 'node scripts/serve.mjs', env: { PORT: port }, url: baseURL },
})
