import { defineConfig } from "@playwright/test";

const port = 3210;

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  workers: 3,
  use: { baseURL: `http://localhost:${port}` },
  projects: [
    { name: "still", testIgnore: /webgl/ },
    // Real GPU, so the live 3D scenes run
    { name: "webgl", testMatch: /webgl/, use: { channel: "chromium", launchOptions: { args: ["--enable-gpu", "--ignore-gpu-blocklist", ...(process.platform === "darwin" ? ["--use-angle=metal"] : [])] } } },
  ],
  webServer: [
    { command: "node tests/e2e/smtp-sink.mjs", url: "http://localhost:2526" },
    {
      // Runs the same standalone server the Docker image uses. Build first: npm run build
      command: "rm -rf .next/standalone/public .next/standalone/.next/static && cp -R public .next/standalone/public && cp -R .next/static .next/standalone/.next/static && node .next/standalone/server.js",
      url: `http://localhost:${port}`,
      env: { PORT: String(port), HOSTNAME: "localhost", SMTP_HOST: "localhost", SMTP_PORT: "2525", EMAIL_FROM: "site@example.com", APPOINTMENT_EMAIL_TO: "clinic@example.com" },
    },
  ],
});
