import { Before, After, setDefaultTimeout, setWorldConstructor, World as CucumberWorld } from '@cucumber/cucumber';
//import * as dotenv from 'dotenv';
import { chromium } from 'playwright';
import type { Browser, BrowserContext, Page } from 'playwright';
import { POManager } from '../pages/page-object-manager.ts';
import fs from 'fs';
import path from 'path';
import { logger } from "../../utils/logger.ts";
import {cleanDownloadsFolder} from '../../utils/actionUtils.ts'

// Load global test data
const globalTestDataPath = path.join("testdata/", 'GlobalTestData.json');
const testDataFromJson = JSON.parse(fs.readFileSync(globalTestDataPath, 'utf-8'));

// Output folders path
const SCREENSHOTS_DIR = path.resolve('test-results/screenshots');
const VIDEOS_DIR = path.resolve('test-results/videos');

// Make sure folders are exist
[SCREENSHOTS_DIR, VIDEOS_DIR].forEach((directory) => {
  if (!fs.existsSync(directory)) fs.mkdirSync(directory, { recursive: true });
});

// Clean results folder 
let isResultsCleaned = false;
function cleanTestResults() {
  [SCREENSHOTS_DIR, VIDEOS_DIR].forEach((directory) => {
   if (fs.existsSync(directory)) {
    fs.readdirSync(directory).forEach((file) => fs.unlinkSync(path.join(directory, file)));
    logger.info(`Cleaned directory: ${directory}`);
    }
  });
}

export class World extends CucumberWorld {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  poManager!: POManager;
  testData: any;

  constructor(options: any) {
  super(options);
  this.testData = null;
  }
}

setWorldConstructor(World);

Before({ timeout: 60 * 1000 }, async function (this: World, scenario) {

    if (!isResultsCleaned) {
      cleanTestResults();
      isResultsCleaned = true;
    }

  logger.info('Launching the browser');
  this.browser = await chromium.launch({ headless: false });
  this.context = await this.browser.newContext({
      recordVideo: {
      dir: VIDEOS_DIR,
      size: { width: 1280, height: 720 },
      },
    });
  this.page = await this.context.newPage();
  this.poManager = new POManager(this.page);
  cleanDownloadsFolder();

  const scenarioName = scenario.pickle.name;
  logger.info(`Running Scenario: ${scenarioName}`)

  /* Scenarion name should match as below  */
  const scenarioNameResults = scenarioName.match(/data (\w+) for index (\d+)/);
  logger.info(`Scenario results : ${scenarioNameResults}`)
  if (scenarioNameResults !== null) {
    const dataKey = scenarioNameResults[1];
    const indexValue = scenarioNameResults[2];
    const index = parseInt(indexValue);
    logger.info(`Test data of ${scenarioName} index value : `+ index)
    const data = testDataFromJson[dataKey];
    if (Array.isArray(data)) {  
      const dataItem = data[index];
      if (!dataItem) {
        throw new Error(` No data found at index ${index} in "${dataKey}"`);
      }
      this.testData = dataItem;
      logger.info(`Loaded array data from "${dataKey}[${index}]":`, dataItem);
    } else if (typeof data === 'object' && data !== null) {
        this.testData = data;
        logger.info(`Loaded object data for key "${dataKey}":`, data);
      } else {
          logger.error(` Invalid test data for key "${dataKey}"`);
  }
}  else {
  logger.info('No test data key/index found in scenario name — skipping test data load.');
  this.testData = null;
  }
});

After(async function (this:World, scenario:any) {

  const scenarioName = scenario.pickle.name;
  const cleanedScenarioName = scenarioName.replace(/( with data.*)$/,'')
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');

  const video = await this.page.video();

  if (scenario.result?.status === "FAILED") {
    const screenshotPath = path.join(SCREENSHOTS_DIR, `${cleanedScenarioName}-${timestamp}.png`);
    await this.page.screenshot({ path: screenshotPath, fullPage: true });
    logger.error(`Screenshot saved: ${screenshotPath}`);
    await this.page.close();
    await this.context.close();

  if (video) {
    try {
    const videoPath = await video.path();
    const ext = path.extname(videoPath);
    const newVideoPath = path.join(VIDEOS_DIR, `${cleanedScenarioName}-${timestamp}${ext}`);
    fs.renameSync(videoPath, newVideoPath);
    logger.info(`Video renamed and saved for failed scenario: ${newVideoPath}`);
    } catch (error) {
      logger.error(`Failed to rename video : ${error}`)
    }

  }
  } else {
    // Scenario pass, delete video
    if (video) {
    const videoPath = await video.path();
    try {
        await this.page.close();
        await this.context.close();
        await new Promise((res)=> setTimeout(res,3000));
        fs.unlinkSync(videoPath);
        logger.info(`Scenario "${cleanedScenarioName}" is passed and video deleted: ${videoPath}`);
    } catch (error) {
        logger.error(`Failed to delete video: ${videoPath} - error ${error}`);
    }
    } 
  }
  await this.browser.close();
  logger.info("Browser closed")
});
 