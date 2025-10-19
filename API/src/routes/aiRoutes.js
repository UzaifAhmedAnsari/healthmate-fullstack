import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { analyzeHandler, getInsightHandler } from "../controllers/aiController.js";

const router = Router();

router.use(requireAuth);

router.post("/analyze/:fileId", analyzeHandler);
router.get("/insight/:fileId", getInsightHandler);

export default router;