import type { Locator, Page } from "playwright";
import { logger } from "../utils/logger.ts";
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from "url";
import { expect } from "playwright/test";

export const customClick = async (locator : Locator, description : string) =>
{
    try {
        logger.info(`Clicking on "${description}" `);
        await locator.waitFor({state : 'visible'});
        await locator.click();
        logger.info(`Successfully clicked : ${description} `);
        
    } catch (error) {
        logger.error(`Failed to click : "${description}" : ${error}`);
    }
}

export const customFill = async (locator:Locator, inputValue:string, description:string) => 
{
    try {
        logger.info(`Filling "${description}" with value as : ${inputValue}`);
        await locator.waitFor({state : 'visible'});
        await locator.clear();
        await locator.fill(inputValue);
        logger.info(`Successfully filled : ${description} `);
        
    } catch (error) {
        logger.error(`Failed to fill "${description}" : ${error}`);
    }
}

export const customSelectOption = async (locator:Locator, inputValue:string, description:string) => 
{
    try {
        logger.info(`Selecting "${description}" with value as : ${inputValue}`);
        await locator.waitFor({state : 'visible'});
        await locator.selectOption(inputValue);
        logger.info(`Successfully option : ${description} is selected `);
        
    } catch (error) {
        logger.error(`Failed to select "${description}" option : ${error}`);
    }
}

export const customFileUpload = async (locator:Locator, filePath:string, description:string) => 
{
    try {
        logger.info(`Uploading "${description}" file from path : ${filePath}`);
        await locator.waitFor({state : 'visible'});
        await locator.setInputFiles(filePath);
        logger.info(`Successfully uploaded : ${description} file from path : ${filePath} `);
        
    } catch (error) {
        logger.error(`Failed to upload "${description}" file : ${error}`);
    }
}

const _fileName = fileURLToPath(import.meta.url);
const __dirname = path.dirname(_fileName);
 
export const cleanDownloadsFolder = async () => 
{
  const downloadDir = path.resolve(__dirname, '../downloads');
  logger.info(`Download file path "${downloadDir}"`)
  if (fs.existsSync(downloadDir)) {
    fs.rmSync(downloadDir, { recursive: true, force: true });
  }
  fs.mkdirSync(downloadDir, { recursive: true });
}

export const downloadButtonClick = async (page:Page,locator:Locator, description:string) =>
{
    
    const [download] = await Promise.all([
    page.waitForEvent('download'), 
    await customClick(locator, description)    
    ]);
 
    const fileName = download.suggestedFilename() || 'default-file-name.txt';
    logger.info(`Downloaded filename : ${fileName}`);
    const downloadedFilePath = path.resolve(__dirname, '../downloads', fileName); 
    logger.info(`Downloaded file path : ${downloadedFilePath}`);
    await download.saveAs(downloadedFilePath);

    const fileExists = fs.existsSync(downloadedFilePath); 
    logger.info(`Verifying downloaded file exists in the file path : ${fileExists}`)
    expect(fileExists).toBe(true);
}