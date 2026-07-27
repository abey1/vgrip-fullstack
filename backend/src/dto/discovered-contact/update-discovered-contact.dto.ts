export interface UpdateDiscoveredContactDto {
    name?: string;
    email?: string;
    bio?: string;
    sourceUrl?: string;
    domain?: string;
    keyword?: string;
    discoveredAt?: Date;
    campaignId?: string;
    crawlLogId?: string | null;
}