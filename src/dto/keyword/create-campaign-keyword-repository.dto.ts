import { CampaignKeywordStatus } from "../../generated/prisma/enums.js";

export interface CreateCampaignKeywordRepositoryDto {
    value: string;
    status: CampaignKeywordStatus;
}