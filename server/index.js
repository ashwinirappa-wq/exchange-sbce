import "dotenv/config";
import express from "express";
import cors from "cors";
import generateRouter from "./routes/generate.js";
import blogRouter from "./routes/blog.js";
import { isConfigured } from "./services/bedrock.js";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get("/api/status", (req, res) => {
  res.json({
    status: "ok",
    aiConfigured: isConfigured(),
    mode: isConfigured() ? "live" : "demo",
  });
});

app.use("/api/generate", generateRouter);
app.use("/api/blog", blogRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`AI Mode: ${isConfigured() ? "LIVE (Bedrock)" : "DEMO (no credentials)"}`);
});
