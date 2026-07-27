import { prisma } from "../db/index.js";
import type { CreateDiscoveredContactDto } from "../dto/discovered-contact/create-discovered-contact.dto.ts";
import type { DiscoveredContactResponseDto } from "../dto/discovered-contact/discovered-contact-response.dto.ts";
import type { UpdateDiscoveredContactDto } from "../dto/discovered-contact/update-discovered-contact.dto.js";

export async function createDiscoveredContact(discoveredContact: CreateDiscoveredContactDto): Promise<DiscoveredContactResponseDto> {
    return prisma.discoveredContact.create({
        data: {
            name: discoveredContact.name,
            email: discoveredContact.email,
            bio: discoveredContact.bio ?? "",
            sourceUrl: discoveredContact.sourceUrl,
            domain: discoveredContact.domain,
            keyword: discoveredContact.keyword,
            discoveredAt: discoveredContact.discoveredAt,
            campaignId: discoveredContact.campaignId,
            crawlLogId: discoveredContact.crawlLogId ?? null,
        },
        select: {
            id: true,
            name: true,
            email: true,
            bio: true,
            sourceUrl: true,
            domain: true,
            keyword: true,
            discoveredAt: true,
            campaignId: true,
            crawlLogId: true,
        }
    });
}

export async function updateDiscoveredContact(id: string, updateDiscoveredContactDto: UpdateDiscoveredContactDto): Promise<DiscoveredContactResponseDto> {
    return await prisma.discoveredContact.update({
        where: { id },
        data: updateDiscoveredContactDto,
        select: {
            id: true,
            name: true,
            email: true,
            bio: true,
            sourceUrl: true,
            domain: true,
            keyword: true,
            discoveredAt: true,
            campaignId: true,
            crawlLogId: true,
        }
    });
}

export async function getDiscoveredContacts(): Promise<DiscoveredContactResponseDto[]> {
    return await prisma.discoveredContact.findMany({
       
        select: {
            id: true,
            name: true,
            email: true,
            bio: true,
            sourceUrl: true,
            domain: true,
            keyword: true,
            discoveredAt: true,
            campaignId: true,
            crawlLogId: true,
        }
    });
}