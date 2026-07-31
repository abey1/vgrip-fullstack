import Fastify from "fastify";
import healthRoutes from "../health/health.routes.js";
import authRoutes from "../auth/auth.routes.js";
import campaignRoutes from "../campaigns/campaign.routes.js";
import cors from "@fastify/cors";
import cookie from "@fastify/cookie";
import { runScheduledJob } from "../scheduler/cron.js";
import discoveredContactRoutes from "../discovered-contact/discovered-contact.routes.js";
import contactRoutes from "../contacts/contact.routes.js";
import searchExecutionRoutes from "../search-executions/search-execution.routes.js";
import { crawlLogRoutes } from "../crawl-logs/crawl-log.routes.js";


const app = Fastify({
    logger: true,
});

await app.register(cookie);

await app.register(cors, {
    origin: ["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:5174", "http://127.0.0.1:5174"],
    credentials: true,
    // @fastify/cors v11 defaults to GET,HEAD,POST only — PUT/DELETE need to be listed.
    methods: ["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
});

app.register(healthRoutes);
app.register(authRoutes);
app.register(campaignRoutes);
app.register(discoveredContactRoutes);
app.register(contactRoutes);
app.register(searchExecutionRoutes);
app.register(crawlLogRoutes);

app.get("/", async()=>{
    return {
        message: "VGRIP Discovery Engine API Running"
    }
})

const start = async () => {
    try{
        await app.listen({
            port: 3000,
            host: "0.0.0.0",
        });
        await runScheduledJob();
        console.log("Server Started")
    }catch(err){
        app.log.error(err);
        process.exit(1);
    }
}

start();