import { createSearchExecution } from "./search.repository.js";
import { updateSearchExecution } from "./search.repository.js";
import type { CreateSearchExecutionDto } from "../dto/execution/create-search-execution.dto.js";
import type { SearchExecutionResponseDto } from "../dto/execution/search-execution-response.dto.js";
import type { UpdateSearchExecutionDto } from "../dto/execution/update-search-execution.dto.js";

export async function createSearchExecutionService(searchExecution: CreateSearchExecutionDto): Promise<SearchExecutionResponseDto> {
    return createSearchExecution(searchExecution);
}

export async function updateSearchExecutionService(searchExecutionId: string, updateSearchExecutionDto: UpdateSearchExecutionDto): Promise<SearchExecutionResponseDto> {
    return updateSearchExecution(searchExecutionId, updateSearchExecutionDto);
}