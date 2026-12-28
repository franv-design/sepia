import { defineConfig } from "@playwright/test"

const existingServer = process.env.BUTTON_BASE_URL
const baseURL = existingServer || "http://127.0.0.1:3104"

export default defineConfig({
  testDir: "./tests/validation",
  workers: 1,
  timeout: 90_000,
  use: {
    baseURL,
    browserName: "chromium",
    channel: process.env.BUTTON_BROWSER_CHANNEL || undefined,
    colorScheme: "light",
    viewport: { width: 1280, height: 900 },
  },
  webServer: existingServer ? undefined : {
    command: "node node_modules/next/dist/bin/next dev --hostname 127.0.0.1 --port 3104",
    url: baseURL + "/lab/button",
    timeout: 120_000,
  },
})
