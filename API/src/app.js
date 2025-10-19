import express from "express";
import helmet from "helmet";
import compression from "compression";
import cors from "cors";
import morgan from "morgan";
import pinoHttp from "pino-http";
import { env } from "./config/env.js";
import { securityHeaders } from "./middleware/security.js";
import { apiLimiter } from "./middleware/rateLimit.js";
import { errorHandler, notFoundHandler } from "./middleware/error.js";
import authRoutes from "./routes/authRoutes.js";
import fileRoutes from "./routes/fileRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import vitalsRoutes from "./routes/vitalsRoutes.js";

const app = express();

app.use(pinoHttp());
app.use(helmet());
app.use(securityHeaders);
app.use(compression());
app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev"));

app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ extended: true }));

app.use("/api", apiLimiter);


app.get("/health", (_req, res) => res.json({ ok: true }));


app.use("/api/auth", authRoutes);
app.use("/api/files", fileRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/vitals", vitalsRoutes);


app.use(notFoundHandler);
app.use(errorHandler);

export default app;