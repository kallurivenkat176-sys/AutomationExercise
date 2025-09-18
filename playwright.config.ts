import { defineConfig } from "@playwright/test";
import * as dotenv from "dotenv";

dotenv.config();

export default defineConfig({
  testDir: "./tests",
  timeout: 120 * 1000,
  expect: {
    timeout: 10000,
  },
  use: {
    baseURL: process.env.BASE_URL,
    browserName: "chromium",
    viewport : {width : 1920 , height :1080},
    headless: false,
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    ignoreHTTPSErrors: true,
    trace: "on-first-retry",
  },
  outputDir : 'test-results',

  reporter: [
    [
      "html",
      {
        outputFolder: "./playwright-report",
        open: "always",
      },
    ],
  ],
  retries: 0,

});
