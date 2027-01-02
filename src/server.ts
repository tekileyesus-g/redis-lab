import express from "express";
import dotenv from "dotenv";
import redis from "./config/redis.js";

import stringRoutes from "./routes/string.routes.js";
import hashRoutes from "./routes/hash.routes.js";
import listRoutes from "./routes/list.routes.js";

dotenv.config();

const app = express();
app.use(express.json());

app.use("/api/strings", stringRoutes);
app.use("/api/hashes", hashRoutes);
app.use("/api/lists", listRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Redis API is running",
  });
});

app.get("/health", async (_req, res) => {
  try {
    const redisStatus = await redis.ping();
    res.status(200).json({
      status: "healthy",
      services: {
        api: "running",
        redis: redisStatus === "PONG" ? "connected" : "unhealthy",
      },
    });
  } catch (error) {
    res.status(500).json({
      status: "unhealthy",
      services: {
        api: "running",
        redis: "disconnected",
      },
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
