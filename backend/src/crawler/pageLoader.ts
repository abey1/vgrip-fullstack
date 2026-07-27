import { chromium } from "playwright";

export async function loadPage(url: string): Promise<string> {
 const browser = await chromium.launch({ headless: true });

 console.log(`[PageLoader] Loading page "${url}"...`);

 try {
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: "networkidle" });
    const html = await page.content();
    console.log(`[PageLoader] Page loaded "${url}"...`);
    return html;
 }finally {
    await browser.close();
 }
//  const page = await browser.newPage();

//  await page.goto(url, { waitUntil: "networkidle" });

//  const html = await page.content();

//  await browser.close();

//  return html;
}
