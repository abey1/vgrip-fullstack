import axios from "axios";
import { createSearchExecutionService } from "./search.service.js";
import type { CreateSearchExecutionDto } from "../dto/execution/create-search-execution.dto.js";
import type { SearchExecutionResponseDto } from "../dto/execution/search-execution-response.dto.js";
import { SearchStatus } from "../generated/prisma/enums.js";
import { updateSearchExecutionService } from "./search.service.js";

export async function searchGoogle(query: string, campaignId: string): Promise<{results: any[], searchExecutionId: string}> {
  console.log(`[Search] Searching for "${query}" in campaign "${campaignId}"...`);

  //create search execution with status running
  const searchExecution: CreateSearchExecutionDto = {
    campaignId: campaignId,
    keyword: query,
    urlsReturned: 0,
    status: SearchStatus.RUNNING,
  };
  const searchExecutionResponse = await createSearchExecutionService(searchExecution);
  console.log(`[Search] Search execution created with status "${searchExecutionResponse.status}"`);

  try {
    const response = await axios.post(
      "https://google.serper.dev/search",
      { q: query },
      {
        headers: {
          // Read at call time so it works regardless of when dotenv loads.
          "X-API-KEY": process.env.SERPER_API_KEY,
          "Content-Type": "application/json",
        },
      }
    );
    console.log(response.data);
   
    const updatedSearchExecution = await updateSearchExecutionService(searchExecutionResponse.id, {
      status: SearchStatus.COMPLETED,
      urlsReturned: response.data.organic.length,
      finishedAt: new Date(),
    });
    console.log(`[Search] Search execution updated with status "${updatedSearchExecution.status}"`);
    console.log(`[Search] Search execution updated with urls returned "${updatedSearchExecution.urlsReturned}"`);
    console.log(`[Search] Search execution updated with finished at "${updatedSearchExecution.finishedAt}"`);
    
    return {results: response.data.organic || [], searchExecutionId: updatedSearchExecution.id};
  } catch (error) {
    const detail = axios.isAxiosError(error)
      ? error.response?.data ?? error.message
      : error;
    console.error(`[Search] Failed for "${query}":`, detail);
    const updatedSearchExecution = await updateSearchExecutionService(searchExecutionResponse.id, {
      status: SearchStatus.FAILED,
      finishedAt: new Date(),
    });
    console.log(`[Search] Search execution updated with status "${updatedSearchExecution.status}"`);
    console.log(`[Search] Search execution updated with finished at "${updatedSearchExecution.finishedAt}"`);

    return {results: [], searchExecutionId: updatedSearchExecution.id};
  }
}
