import { analyzeReport, getInsightByFile } from "../services/aiService.js";
import { ok } from "../utils/responses.js";

export const analyzeHandler = async (req, res, next) => {
  try {
    const fileId = req.params.fileId;
    const insight = await analyzeReport({ userId: req.user.id, fileId });
    res.status(201).json(ok(insight));
  } catch (err) {
    next(err);
  }
};

export const getInsightHandler = async (req, res, next) => {
  try {
    const fileId = req.params.fileId;
    const insight = await getInsightByFile(req.user.id, fileId);
    res.json(ok(insight));
  } catch (err) {
    next(err);
  }
};