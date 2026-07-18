/*
  Warnings:

  - Added the required column `campaignId` to the `DiscoveredContact` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "CrawlStatus" AS ENUM ('RUNNING', 'SUCCESS', 'FAILED');

-- CreateEnum
CREATE TYPE "SearchStatus" AS ENUM ('RUNNING', 'COMPLETED', 'FAILED');

-- CreateEnum
CREATE TYPE "CampaignStatus" AS ENUM ('ACTIVE', 'INACTIVE');

-- CreateEnum
CREATE TYPE "CampaignKeywordStatus" AS ENUM ('ACTIVE', 'INACTIVE');

-- CreateEnum
CREATE TYPE "ExecutionFrequency" AS ENUM ('EVERY_15_MINUTES', 'EVERY_30_MINUTES', 'HOURLY', 'DAILY', 'WEEKLY');

-- AlterTable
ALTER TABLE "DiscoveredContact" ADD COLUMN     "campaignId" TEXT NOT NULL,
ADD COLUMN     "crawlLogId" TEXT;

-- CreateTable
CREATE TABLE "Campaign" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "status" "CampaignStatus" NOT NULL DEFAULT 'ACTIVE',
    "executionFrequency" "ExecutionFrequency" NOT NULL,
    "dailyRecordLimit" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Campaign_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Keyword" (
    "id" TEXT NOT NULL,
    "value" TEXT NOT NULL,

    CONSTRAINT "Keyword_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CampaignKeyword" (
    "campaignId" TEXT NOT NULL,
    "keywordId" TEXT NOT NULL,
    "status" "CampaignKeywordStatus" NOT NULL DEFAULT 'ACTIVE',

    CONSTRAINT "CampaignKeyword_pkey" PRIMARY KEY ("campaignId","keywordId")
);

-- CreateTable
CREATE TABLE "SearchExecution" (
    "id" TEXT NOT NULL,
    "campaignId" TEXT NOT NULL,
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "finishedAt" TIMESTAMP(3),
    "keyword" TEXT NOT NULL,
    "urlsReturned" INTEGER NOT NULL DEFAULT 0,
    "status" "SearchStatus" NOT NULL DEFAULT 'RUNNING',

    CONSTRAINT "SearchExecution_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CrawlLog" (
    "id" TEXT NOT NULL,
    "searchExecutionId" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "status" "CrawlStatus" NOT NULL DEFAULT 'RUNNING',
    "durationMs" INTEGER,
    "error" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CrawlLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Campaign_name_key" ON "Campaign"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Keyword_value_key" ON "Keyword"("value");

-- CreateIndex
CREATE INDEX "CampaignKeyword_campaignId_idx" ON "CampaignKeyword"("campaignId");

-- CreateIndex
CREATE INDEX "CampaignKeyword_keywordId_idx" ON "CampaignKeyword"("keywordId");

-- CreateIndex
CREATE INDEX "SearchExecution_campaignId_idx" ON "SearchExecution"("campaignId");

-- CreateIndex
CREATE INDEX "CrawlLog_searchExecutionId_idx" ON "CrawlLog"("searchExecutionId");

-- CreateIndex
CREATE INDEX "CrawlLog_url_idx" ON "CrawlLog"("url");

-- CreateIndex
CREATE INDEX "DiscoveredContact_campaignId_idx" ON "DiscoveredContact"("campaignId");

-- CreateIndex
CREATE INDEX "DiscoveredContact_sourceUrl_idx" ON "DiscoveredContact"("sourceUrl");

-- CreateIndex
CREATE INDEX "DiscoveredContact_crawlLogId_idx" ON "DiscoveredContact"("crawlLogId");

-- AddForeignKey
ALTER TABLE "DiscoveredContact" ADD CONSTRAINT "DiscoveredContact_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "Campaign"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DiscoveredContact" ADD CONSTRAINT "DiscoveredContact_crawlLogId_fkey" FOREIGN KEY ("crawlLogId") REFERENCES "CrawlLog"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CampaignKeyword" ADD CONSTRAINT "CampaignKeyword_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "Campaign"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CampaignKeyword" ADD CONSTRAINT "CampaignKeyword_keywordId_fkey" FOREIGN KEY ("keywordId") REFERENCES "Keyword"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SearchExecution" ADD CONSTRAINT "SearchExecution_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "Campaign"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CrawlLog" ADD CONSTRAINT "CrawlLog_searchExecutionId_fkey" FOREIGN KEY ("searchExecutionId") REFERENCES "SearchExecution"("id") ON DELETE CASCADE ON UPDATE CASCADE;
