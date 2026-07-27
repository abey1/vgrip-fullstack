import { keywords } from "../config/keywords.js";
import { searchGoogle } from "../search/searchService.js";
import { filterUrls } from "../filter/urlFilter.js";
import { loadPage } from "../crawler/pageLoader.js";
import { extractProfile } from "../extractor/extractService.js";
// import { saveProfile } from "../db/repo.js";
import { dedupeByEmail } from "../utils/dedupe.js";
import { findCampaignKeywords } from "../campaigns/campaign.service.js";
import {  updateCrawlLogService, createCrawlLogService } from "../crawl-logs/crawl-log.service.js";
import { CrawlStatus } from "../generated/prisma/enums.js";
import { createDiscoveredContactService } from "../discovered-contact/discovered-contact.service.js";

// stub function to run pipeline
export async function runPipeline(campaignId: string){

}

// export async function runPipeline(campaignId: string) {
//   const commonQueryKeyword = " staff people profile researcher team";

//   console.log("Running pipeline for campaign", campaignId);

//   const campaignKeywords = await findCampaignKeywords(campaignId);
//   if (!campaignKeywords?.length) {
//     console.log(`[Pipeline] No keywords for campaign ${campaignId}, skipping`);
//     return;
//   }

//   const keywords = campaignKeywords
//     .filter((item) => item.status === "ACTIVE")
//     .map((item) => item.keyword.value);

//   console.log(`[Pipeline] Active keywords:`, keywords);
//   console.log("[Pipeline] Starting run...");


//   for (let keyword of keywords) {

//     keyword = keyword + commonQueryKeyword;

//     console.log(`[Pipeline] Keyword: ${keyword}`);
//     const {results, searchExecutionId} = await searchGoogle(keyword, campaignId);
    
    

//     const urls = filterUrls(results);
//     console.log(`[Urls] ${JSON.stringify(urls)}`);
//     for (const url of urls.slice(0, 20)) {

//       const startedAt = Date.now();
//       console.log(`[CrawlLog] Creating crawl log for url: ${url}`);
//       console.log(`[StartedAt] ${startedAt}`);
//       // Create crawl log
//       const crawlLog = await createCrawlLogService({
//         searchExecutionId,
//         url,
//         status: CrawlStatus.RUNNING,
//       });
//       console.log(`[CrawlLog] Crawl log created with id: ${crawlLog.id}`);
//       try {
//         const html = await loadPage(url);

//         await updateCrawlLogService(crawlLog.id, {
//           status: CrawlStatus.SUCCESS,
//           durationMs: Date.now() - startedAt,
//         });

//         console.log(`[CrawlLog] Crawl log updated with status "${crawlLog.status}" and duration "${crawlLog.durationMs}"`);
//         console.log(`[CrawlLog] Crawl log updated with status "${crawlLog.status}" and duration "${crawlLog.durationMs}"`);


//         const profile = await extractProfile(html, url, keyword);
//         console.log(`[Profile] ${JSON.stringify(profile)}`);
//         if (!profile?.email) {
//           console.log("[Skip] No email found");
//           continue;
//         }
//         if (dedupeByEmail(profile.email)) {
//           // await saveProfile(profile);
//           await createDiscoveredContactService({
//             name: profile.name ?? "",
//             email: profile.email,
//             bio: profile.bio ?? "",
//             sourceUrl: url,
//             domain: profile.domain,
//             keyword: keyword,
//             discoveredAt: new Date(),
//             campaignId: campaignId,
//             crawlLogId: crawlLog.id,
//           });
//           console.log(`[Saved] ${profile.email}`);
//         } else {
//           console.log(`[Duplicate] ${profile.email}`);
//         }
//       } catch (err) {
//         await updateCrawlLogService(crawlLog.id, {
//           status: CrawlStatus.FAILED,
//           durationMs: Date.now() - startedAt,
//           error: err instanceof Error ? err.message : "Unknown error",
//         });
//         console.log(`[Error] ${url}`, err);
//       }
//       }
//       console.log(`[Pipeline] Run complete for keyword: ${keyword}`);
//     }
//     console.log("[Pipeline] Run complete");
//   }
  


  // for (const keyword of keywords) {
  //   console.log(`[Pipeline] Keyword: ${keyword}`);
  //   const results = await searchGoogle(keyword);
  //   const urls = filterUrls(results);
  //   for (const url of urls.slice(0, 20)) {
  //     try {
  //       const html = await loadPage(url);
  //       const profile = await extractProfile(html, url, keyword);
  //       if (!profile?.email) {
  //         console.log("[Skip] No email found");
  //         continue;
  //       }
  //       if (dedupeByEmail(profile.email)) {
  //         await saveProfile(profile);
  //         console.log(`[Saved] ${profile.email}`);
  //       } else {
  //         console.log(`[Duplicate] ${profile.email}`);
  //       }
  //     } catch (err) {
  //       console.log(`[Error] ${url}`, err);
  //     }
  //   }
  // }






// export async function runPipeline() {
//   console.log("[Pipeline] Starting run...");
 
//   for (const keyword of keywords) {
//     console.log(`[Pipeline] Keyword: ${keyword}`);
 
//     const results = await searchGoogle(keyword);
 
//     const urls = filterUrls(results);
 
//     for (const url of urls.slice(0, 20)) {
//       try {
//         const html = await loadPage(url);
 
//         const profile = await extractProfile(html, url, keyword);
 
//         if (!profile?.email) {
//           console.log("[Skip] No email found");
//           continue;
//         }
 
//         if (dedupeByEmail(profile.email)) {
//           await saveProfile(profile);
//           console.log(`[Saved] ${profile.email}`);
//         } else {
//           console.log(`[Duplicate] ${profile.email}`);
//         }
 
//       } catch (err) {
//         console.log(`[Error] ${url}`, err);
//       }
//     }
//   }
 
//   console.log("[Pipeline] Run complete");
//  }
 