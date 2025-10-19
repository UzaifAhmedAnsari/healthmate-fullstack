import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { addHandler, listHandler } from "../controllers/vitalsController.js";

const router = Router();

router.use(requireAuth);

router.post("/", addHandler);
router.get("/", listHandler);

export default router;