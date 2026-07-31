import cron, { type ScheduledTask }  from "node-cron";
import { runPipeline } from "../pipeline/runPipeline.js";
import waitForDatabase from "../db/waitForDatabase.js";
import { findActiveCampaignsByFrequency } from "../campaigns/campaign.repository.js";
import type { CampaignResponseDto } from "../dto/campaign/campaign-response.dto.js";

const campaignTasks = new Map<string, ScheduledTask>();
const runningCampaigns = new Set<string>();

export const FREQUENCY_CRONS = {
  EVERY_15_MINUTES: "*/15 * * * *",
  EVERY_30_MINUTES: "*/30 * * * *",
  HOURLY: "0 * * * *",
  DAILY: "0 2 * * *",
  WEEKLY: "0 2 * * 1",
} as const;

export function scheduleCampaign(campaign: {
  id: string;
  executionFrequency: keyof typeof FREQUENCY_CRONS;
}) {
  console.log("Scheduling campaign", campaign.id);
  // replace existing schedule if frequency changed / already scheduled
  unscheduleCampaign(campaign.id);
  const expression = FREQUENCY_CRONS[campaign.executionFrequency];
  const task = cron.schedule(expression, () => {
    void runCampaign(campaign.id);
  });
  campaignTasks.set(campaign.id, task);
}

export function unscheduleCampaign(campaignId: string) {
  console.log("Unscheduling campaign", campaignId);
  const task = campaignTasks.get(campaignId);
  if (!task) return;
  task.stop();
  task.destroy(); // important in v4 so it is fully removed
  campaignTasks.delete(campaignId);
}

export async function runCampaign(campaignId: string) {
  if (runningCampaigns.has(campaignId)) {
    console.log(`[Scheduler] Campaign ${campaignId} already running, skip`);
    return;
  }

  runningCampaigns.add(campaignId);
  try {
    console.log(`[Scheduler] Running campaign ${campaignId}`);
    await runPipeline(campaignId);
  } catch (err) {
    console.error(`[Scheduler] Pipeline failed for ${campaignId}`, err);
  } finally {
    runningCampaigns.delete(campaignId);
  }
}

export async function runScheduledJob() {
  await waitForDatabase();

  const campaigns = await findActiveCampaignsByFrequency();

  console.log(
    `[Scheduler] Found ${campaigns.length} active campaign(s) to schedule`,
  );

  for (const campaign of campaigns) {
    scheduleCampaign({
      id: campaign.id,
      executionFrequency: campaign.executionFrequency,
    });
    console.log(
      `[Scheduler] Scheduled campaign ${campaign.id} (${campaign.executionFrequency})`,
    );

    // Fire-and-forget so server startup is not blocked by long pipelines
    void runCampaign(campaign.id);
  }
}
