import Joi from "joi";
import { uploadReport, listReports, getReportByIdForUser } from "../services/fileService.js";
import { ok } from "../utils/responses.js";
import { v2 as cloudinary } from "cloudinary";
import { env } from "../config/env.js";


cloudinary.config({
  cloud_name: env.CLOUDINARY_CLOUD_NAME,
  api_key: env.CLOUDINARY_API_KEY,
  api_secret: env.CLOUDINARY_API_SECRET,
});

const uploadSchema = Joi.object({
  type: Joi.string().valid("lab", "xray", "ultrasound", "prescription", "other").required(),
  reportDate: Joi.string().isoDate().required()
});

export const uploadHandler = async (req, res, next) => {
  try {
    if (!req.file) return next({ status: 400, message: "File required" });
    const { error, value } = uploadSchema.validate(req.body, { abortEarly: false, stripUnknown: true });
    if (error) return next({ status: 400, message: "Validation error", details: error.details });

    const fileDoc = await uploadReport({
      userId: req.user.id,
      buffer: req.file.buffer,
      filename: req.file.originalname,
      mimeType: req.file.mimetype,
      type: value.type,
      reportDate: new Date(value.reportDate)
    });

    res.status(201).json(ok(fileDoc));
  } catch (err) {
    next(err);
  }
};

export const listHandler = async (req, res, next) => {
  try {
    const page = Number(req.query.page || 1);
    const pageSize = Number(req.query.pageSize || 20);
    const result = await listReports(req.user.id, page, pageSize);
    res.json(ok(result));
  } catch (err) {
    next(err);
  }
};

export const downloadHandler = async (req, res, next) => {
  try {
    const file = await getReportByIdForUser(req.params.id, req.user.id);

    const response = await fetch(file.fileUrl);
    if (!response.ok) {
      const text = await response.text().catch(() => "");
      throw new Error(`Failed to fetch from Cloudinary: ${response.status} ${response.statusText} ${text}`);
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    res.setHeader("Content-Type", file.mimeType);
    res.setHeader("Content-Disposition", `inline; filename="${encodeURIComponent(file.filename)}"`);
    res.setHeader("Content-Length", buffer.length);
    res.send(buffer);
  } catch (err) {
    console.error("downloadHandler error:", err);
    next(err);
  }
};

export const getReportHandler = async (req, res, next) => {
  try {
    const file = await getReportByIdForUser(req.params.id, req.user.id);
    res.json(ok(file));
  } catch (err) {
    next(err);
  }
};