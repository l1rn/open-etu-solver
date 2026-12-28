import { BrowserContext, Page } from "playwright";
import { LinkBase } from "./dtypes/link";
import { filterCourseLinks, filterPhysicsRelatedTopics } from "./filterUtil";
import { writeFile } from 'node:fs';
import { VideoMetadata } from "./dtypes/metadata";

export const parseLinksIntoFile = async(path: string, page: Page, linkFilter: (link: LinkBase) => boolean) => {
    let links: LinkBase[] = await page.getByRole('link').evaluateAll(
        elements => elements.map((el, index) => ({
            index: index,
            text: el.textContent.trim() ?? '',
            href: (el as HTMLAnchorElement).href
        }))
    );

    links = links
        .filter(linkFilter)
        .filter(e => e.text !== '')
        
    const output_json = {
        links: links
    }

    writeFile(path, JSON.stringify(output_json, null, 4), (err: any) => {
        if(err) throw err;
        console.log(`The file ${path} has been saved!`)
    })
}

export const parseButtonLinksIntoFile = async(page: Page, ctx: BrowserContext, baseUrl: string) =>{
    const closed = await page.locator('button[aria-expanded="false"]')
    await closed.first().waitFor();
    for(let i = 0; i < 100 && await closed.count() > 0; i++){
        await closed.first().click();
    }

    const hrefs = await page.getByRole("link").evaluateAll(
        els => els
            .map(el => (el as HTMLAnchorElement).href)
            .filter(h => /jump_to/.test(h))
    );
    if (hrefs.length === 0) throw new Error('No links found');
    await page.goto("https://open.etu.ru/courses/course-v1:kafedra-fiziki+FIZIKA1+fall_2026/courseware/543ab8dc47d84fd6bc2da44598f63bf2/6c16190dab494b3a94e3c0e68f067383/1?activate_block_id=block-v1%3Akafedra-fiziki%2BFIZIKA1%2Bfall_2026%2Btype%40vertical%2Bblock%40ce69d4e5d5814469875051a862890517");
    console.log(hrefs);

    const video = await page.locator('div.video[data-metadata]').first()
    await video.waitFor({ state: 'attached' });

    const raw = await video.getAttribute('data-metadata');
    if (!raw) throw new Error('No metadata');

    const metadata: VideoMetadata = JSON.parse(raw);
    
    const result = await page.evaluate(async (metadata) => {
        const csrfToken = document.cookie
            .split("; ")
            .find(r => r.startsWith("csrftoken="))
            ?.split("=")[1];

        const response = await fetch(metadata.publishCompletionUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-Csrftoken": csrfToken || ""
            },
            body: JSON.stringify({ completion: 1 }),
            credentials: "include"
        });

        return {
            status: response.status,
            ok: response.ok,
            body: await response.text()
        };
    }, metadata);

   
}