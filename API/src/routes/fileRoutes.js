import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { upload } from "../libs/multer.js";
import { uploadHandler, listHandler, downloadHandler, getReportHandler } from "../controllers/fileController.js";

const router = Router();

router.use(requireAuth);

router.post("/upload", upload.single("file"), uploadHandler);
router.get("/", listHandler);
router.get("/:id", getReportHandler);
router.get("/:id/download", downloadHandler);

export default router;