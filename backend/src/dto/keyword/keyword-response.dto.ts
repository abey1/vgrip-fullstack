import { CampaignKeywordStatus } from "../../generated/prisma/enums.js";
export interface KeywordResponseDto  {
    keyword: {
        id: string;
        value: string;
    };
    status: CampaignKeywordStatus;
}