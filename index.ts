import { writeFile, readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { filterCourseLinks, filterPhysicsCourseLink, filterPhysicsLink } from './src/filterUtil';
import { LinkBase, LinkData } from './src/dtypes/link';
import { parseButtonLinksIntoFile, parseLinksIntoFile } from './src/linkParserUtil';

const MAIN_DIR = "data/";
const DASHBOARDS_LINKS = MAIN_DIR + "dashboars_links.json";
const PHYSICS_LINKS = MAIN_DIR + "physics_links.json";
const browserOptions = {
    headless: false
}

const baseURL = "https://open.etu.ru";
const userDataDir = "browser-profile/"
const ctx = await chromium.launchPersistentContext(userDataDir, browserOptions);
const page = await ctx.newPage();
await page.goto(baseURL);

await parseLinksIntoFile(DASHBOARDS_LINKS, page, filterCourseLinks);
let data: LinkData;
try{
    const rawData = readFileSync(DASHBOARDS_LINKS, 'utf8');
    data = JSON.parse(rawData) as LinkData;
    const dedicatedLink = data.links.find(filterPhysicsLink);
    if (!dedicatedLink) throw new Error('Physics course link not found');
    await page.goto(dedicatedLink.href);
    await parseButtonLinksIntoFile(page, ctx, baseURL);
    console.log();

} catch(err: any){
    console.error(err)
}