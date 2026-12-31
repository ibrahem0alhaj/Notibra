import { defineConfig, devices } from '@playwright/test'
import { existsSync } from 'node:fs'
const port = 4173
const url = 'http://127.0.0.1:' + port
export default defineConfig({
  testDir: './tests',
  testMatch: '*.spec.ts',
  // Each browser case has its own in-memory encounter and isolated context.
  workers: process.env.GITHUB_ACTIONS ? 2 : 1,
  retries: 0,
  timeout: 30000,
  use: {
    baseURL: url,
    launchOptions:
      !process.env.GITHUB_ACTIONS && existsSync('/usr/bin/chromium')
        ? { executablePath: '/usr/bin/chromium' }
        : {},
  },
  projects: [
    { name: 'desktop', use: devices['Desktop Chrome'] },
    { name: 'mobile', use: { ...devices['Pixel 7'], viewport: { width: 360, height: 800 } } },
  ],
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port ' + port + ' --strictPort',
    url,
    timeout: 20000,
    gracefulShutdown: { signal: 'SIGTERM', timeout: 3000 },
  },
})
