-- DropForeignKey
ALTER TABLE "DiscoveredContact" DROP CONSTRAINT "DiscoveredContact_campaignId_fkey";

-- AddForeignKey
ALTER TABLE "DiscoveredContact" ADD CONSTRAINT "DiscoveredContact_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "Campaign"("id") ON DELETE CASCADE ON UPDATE CASCADE;
