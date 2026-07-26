import { keywords } from "../config/keywords.js";
import { searchGoogle } from "../search/searchService.js";
import { filterUrls } from "../filter/urlFilter.js";
import { loadPage } from "../crawler/pageLoader.js";
import { extractProfile } from "../extractor/extractService.js";
import { saveProfile } from "../db/repo.js";
import { dedupeByEmail } from "../utils/dedupe.js";
import { findCampaignKeywords } from "../campaigns/campaign.service.js";

export async function runPipeline(campaignId: string) {
  console.log("Running pipeline for campaign", campaignId);

  const campaignKeywords = await findCampaignKeywords(campaignId);
  if (!campaignKeywords?.length) {
    console.log(`[Pipeline] No keywords for campaign ${campaignId}, skipping`);
    return;
  }

  const keywords = campaignKeywords
    .filter((item) => item.status === "ACTIVE")
    .map((item) => item.keyword.value);

  console.log(`[Pipeline] Active keywords:`, keywords);
  console.log("[Pipeline] Starting run...");


  for (const keyword of keywords) {
    console.log(`[Pipeline] Keyword: ${keyword}`);
    const results = await searchGoogle(keyword);
    const urls = filterUrls(results);
    for (const url of urls.slice(0, 20)) {
      try {
        const html = await loadPage(url);
        const profile = await extractProfile(html, url, keyword);
        if (!profile?.email) {
          console.log("[Skip] No email found");
          continue;
        }
        if (dedupeByEmail(profile.email)) {
          await saveProfile(profile);
          console.log(`[Saved] ${profile.email}`);
        } else {
          console.log(`[Duplicate] ${profile.email}`);
        }
      } catch (err) {
        console.log(`[Error] ${url}`, err);
      }
      }
      console.log(`[Pipeline] Run complete for keyword: ${keyword}`);
    }
    console.log("[Pipeline] Run complete");
  }
  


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
 