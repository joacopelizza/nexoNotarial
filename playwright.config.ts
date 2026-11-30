import { defineConfig, devices } from '@playwright/test';

const host = 'http://127.0.0.1';

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.spec.ts',
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    ...devices['Desktop Chrome'],
    baseURL: `${host}:5173`,
    trace: 'retain-on-failure',
  },
  webServer: [
    {
      command: 'npm run dev',
      url: `${host}:3000/api/salud`,
      reuseExistingServer: !process.env.CI,
      timeout: 60_000,
      env: {
        NODE_ENV: 'development',
        DEMO_MODE: 'true',
        PORT: '3000',
        DATABASE_URL: 'postgres://nexo:local-only@127.0.0.1:5432/nexo',
        SESSION_SECRET: 'playwright-e2e-session-secret-local-only',
        INITIAL_USERNAME: 'e2e-user',
        INITIAL_EMAIL: 'e2e@example.test',
        INITIAL_PASSWORD: 'e2e-password-not-used',
        FRONTEND_ORIGIN: `${host}:5173`,
      },
    },
    {
      command: 'npm run dev:web -- --host 127.0.0.1',
      url: `${host}:5173`,
      reuseExistingServer: !process.env.CI,
      timeout: 60_000,
    },
  ],
});
