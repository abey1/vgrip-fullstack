import Fastify from "fastify";
import healthRoutes from "../health/health.routes.js";
import authRoutes from "../auth/auth.routes.js";
import campaignRoutes from "../campaigns/campaign.routes.js";

const app = Fastify({
    logger: true,
});

app.register(healthRoutes);
app.register(authRoutes);
app.register(campaignRoutes);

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
        console.log("Server Started")
    }catch(err){
        app.log.error(err);
        process.exit(1);
    }
}

start();