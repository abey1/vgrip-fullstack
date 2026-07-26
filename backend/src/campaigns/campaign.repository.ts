import { prisma } from "../db/index.js";


import type { CreateCampaignRepositoryDto } from "../dto/campaign/create-campaign-repository.dto.js";

import type { UpdateCampaignRepositoryDto } from "../dto/campaign/update-campaign-repository.dto.js";
import type { CampaignResponseDto } from "../dto/campaign/campaign-response.dto.js";
import type { KeywordResponseDto } from "../dto/keyword/keyword-response.dto.js";

export async function findById(id: string): Promise<CampaignResponseDto | null> {
    return prisma.campaign.findUnique({
        where: {
            id,
        },
        select: {
            id: true,
            name: true,
            description: true,
            status: true,
            executionFrequency: true,
            dailyRecordLimit: true,
            createdById: true,
            updatedById: true,
            campaignKeywords: {
                select: {
                    keyword: {
                        select: { id: true, value: true },
                    },
                    status: true,
                },
            },
            createdAt: true,
            updatedAt: true,
        },
    });
}

export async function findAll() : Promise<CampaignResponseDto[]> {
    const campaigns = await prisma.campaign.findMany({
        select: {
            id: true,
            name: true,
            description: true,
            status: true,
            executionFrequency: true,
            dailyRecordLimit: true,
            createdById: true,
            updatedById: true,
            campaignKeywords: {
                select: {
                    keyword: {
                        select: { id: true, value: true },
                    },
                    status: true,
                },
            },
            createdAt: true,
            updatedAt: true,
        },
    });
    return campaigns;
}

export async function create(campaign: CreateCampaignRepositoryDto) {
    return prisma.campaign.create({
        data: {
            name: campaign.name,
            description: campaign.description ?? null,
            status: campaign.status,
            executionFrequency: campaign.executionFrequency,
            dailyRecordLimit: campaign.dailyRecordLimit,
            createdById: campaign.createdById,
            updatedById: campaign.createdById,

            campaignKeywords: {
                create: campaign.keywords.map((item) => ({
                    status: item.status,
                    keyword: {
                        create: { value: item.value },
                    },
                })),
            },
        },
        select: {
            id: true,
            name: true,
            description: true,
            status: true,
            executionFrequency: true,
            dailyRecordLimit: true,
            createdById: true,
            updatedById: true,
            campaignKeywords: {
                select: {
                    keyword: {
                        select: { id: true, value: true },
                    },
                    status: true,
                },
            },
        },
    });
}

export async function update(campaign: UpdateCampaignRepositoryDto) {
    return prisma.campaign.update({
        where: {
            id: campaign.id,
        },
        data: {
            ...(campaign.name !== undefined ? { name: campaign.name } : {}),
            ...(campaign.description !== undefined
                ? { description: campaign.description }
                : {}),
            ...(campaign.status !== undefined ? { status: campaign.status } : {}),
            ...(campaign.executionFrequency !== undefined
                ? { executionFrequency: campaign.executionFrequency }
                : {}),
            ...(campaign.dailyRecordLimit !== undefined
                ? { dailyRecordLimit: campaign.dailyRecordLimit }
                : {}),
            updatedById: campaign.updatedById,
            ...(campaign.keywords !== undefined
                ? {
                      campaignKeywords: {
                          deleteMany: {},
                          create: campaign.keywords.map((item) => ({
                              status: item.status,
                              keyword: {
                                  create: { value: item.value },
                              },
                          })),
                      },
                  }
                : {}),
        },
        select: {
            id: true,
            name: true,
            description: true,
            status: true,
            executionFrequency: true,
            dailyRecordLimit: true,
            createdById: true,
            updatedById: true,
            createdAt: true,
            updatedAt: true,
            campaignKeywords: {
                select: {
                    keyword: {
                        select: { id: true, value: true },
                    },
                    status: true,
                },
            },
        },
    });
}


export async function deleteCampaign(id: string) {

    return prisma.$transaction(async (tx) => {

        const deletedCampaign = await tx.campaign.delete({
            where: {
                id: id,
            },
            select: {
                id: true,
                name: true,
                description: true,
                status: true,
                executionFrequency: true,
                dailyRecordLimit: true,
                createdById: true,
                updatedById: true,
                campaignKeywords: {
                    select: {
                        keyword: {
                            select: { id: true, value: true },
                        },
                        status: true,
                    },
                },
            },
        });

        //delete all related keywords related with the campaign
        await tx.keyword.deleteMany({
            where:{
                campaignKeywords:{
                    none: {}
                }
            }
        })

        return deletedCampaign;

    })

    
}

export async function findActiveCampaignsByFrequency(): Promise<CampaignResponseDto[]> {
    const campaigns = await prisma.campaign.findMany({
        where: {
            status: "ACTIVE",
        },
        select: {
            id: true,
            name: true,
            description: true,
            status: true,
            executionFrequency: true,
            dailyRecordLimit: true,
            createdById: true,
            updatedById: true,
            campaignKeywords: {
                select: {
                    keyword: {
                        select: { id: true, value: true },
                    },
                    status: true,
                },
            },
            createdAt: true,
            updatedAt: true,
        },
    });
    return campaigns;
}

export async function findCampaignKeywords(campaignId: string): Promise<KeywordResponseDto[]> {
    const keywords = await prisma.campaignKeyword.findMany({
        where: {
            campaignId: campaignId,
        },
        select: {
            keyword: {
                select: {
                    id: true,
                    value: true,
                },
            },
            status: true,
        },
    });
    return keywords.map((keyword) => ({
        keyword:{
            id: keyword.keyword.id,
            value: keyword.keyword.value,
        },
        status: keyword.status,
    }));
}