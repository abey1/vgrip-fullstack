import { prisma } from "../db/index.js";
import type { DeleteCampaignDto } from "../dto/campaign/delete-campaign.dto.js";


import type { CreateCampaignRepositoryDto } from "../dto/campaign/create-campaign-repository.dto.js";

import type { UpdateCampaignRepositoryDto } from "../dto/campaign/update-campaign-repository.dto.js";

export async function findById(id: string) {
    return prisma.user.findUnique({
        where: {
            id,
        },
    });
}

export async function findAll() {
    return prisma.campaign.findMany();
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


export async function deleteCampaign(dto: DeleteCampaignDto) {

    return prisma.$transaction(async (tx) => {

        const deletedCampaign = await tx.campaign.delete({
            where: {
                id: dto.id,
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