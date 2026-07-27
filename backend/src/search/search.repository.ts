import { prisma } from "../db/index.js";
import type { CreateSearchExecutionDto } from "../dto/execution/create-search-execution.dto.js";
import type { SearchExecutionResponseDto } from "../dto/execution/search-execution-response.dto.js";
import type { UpdateSearchExecutionDto } from "../dto/execution/update-search-execution.dto.js";

export async function createSearchExecution(searchExecution: CreateSearchExecutionDto): Promise<SearchExecutionResponseDto> {
    return prisma.searchExecution.create({
        data: searchExecution,
        select: {
            id: true,
            campaignId: true,
            startedAt: true,
            finishedAt: true,
            keyword: true,
            urlsReturned: true,
            status: true,
        },
    });
}

export async function findSearchExecutionById(id: string): Promise<SearchExecutionResponseDto | null> {
    return prisma.searchExecution.findUnique({
        where: { id },
        select: {
            id: true,
            campaignId: true,
            startedAt: true,
            finishedAt: true,
            keyword: true,
            urlsReturned: true,
            status: true,
        },
    });
}

export async function updateSearchExecution(id: string, updateSearchExecution: UpdateSearchExecutionDto): Promise<SearchExecutionResponseDto> {
    return prisma.searchExecution.update({
        where: { id },
        data: updateSearchExecution,
        select: {
            id: true,
            campaignId: true,
            startedAt: true,
            finishedAt: true,
            keyword: true,
            urlsReturned: true,
            status: true,
        },
    });
}