import express from "express";
import pinoHttp from "pino-http";
import { applySecurity } from "./middleware/security";
import { apiRouter } from "./modules";

export const app = express();

app.use(pinoHttp());
app.use(express.json());
applySecurity(app);

app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/v1", apiRouter);
