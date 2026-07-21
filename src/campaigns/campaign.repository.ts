import { prisma } from "../db/index.js";

import type { CreateCampaignRepositoryDto } from "../dto/campaign/create-campaign-repository.dto.js";

export async function findById(id: string){
    return prisma.user.findUnique({
        where: {
            id,
        },
    })
}

export async function findAll(){
    return prisma.campaign.findMany();
}

export async function create(campaign: CreateCampaignRepositoryDto){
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
                create: campaign.keywords.map(item => ({
                    status: item.status,
                    keyword:{
                        create: {value:item.value},
                    }
                })),
            },
        },
        select: {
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
                        select: {value: true},
                    },
                },
            },
        },
    })
}