import { writeFile } from 'node:fs';
import { chromium } from 'playwright';

const MAIN_DIR = "data/"
const DATA_FILE = MAIN_DIR + "home_links.json"

const browserOptions = {
    headless: false
}

const baseURL = "https://open.etu.ru/";
const userDataDir = "browser-profile/"
const ctx = await chromium.launchPersistentContext(userDataDir, browserOptions);
const page = await ctx.newPage();
await page.goto(baseURL);

const links = {
    home: await page.getByRole('link').allInnerTexts()
};

links.home = await links.home.filter(l => l.trim() !== '');

const output_json = {
    home_links: links.home 
}

writeFile(DATA_FILE, JSON.stringify(output_json, null, 4), (err) => {
    if(err) throw err;
    console.log(`The file ${DATA_FILE} has been saved!`)
})
