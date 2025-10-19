import Joi from "joi";
import { addVitals, listVitals } from "../services/vitalsService.js";
import { ok } from "../utils/responses.js";

const vitalsSchema = Joi.object({
  bpSystolic: Joi.number().min(50).max(250).optional(),
  bpDiastolic: Joi.number().min(30).max(150).optional(),
  sugar: Joi.number().min(20).max(600).optional(),
  weight: Joi.number().min(2).max(500).optional(),
  notes: Joi.string().max(500).optional(),
  measureDate: Joi.string().isoDate().required()
}).custom((value, helpers) => {
  if (!value.bpSystolic && !value.sugar && !value.weight) {
    return helpers.error("any.custom", { message: "At least one vital required" });
  }
  return value;
}, "At least one vital");

export const addHandler = async (req, res, next) => {
  try {
    const body = vitalsSchema.validate(req.body, { abortEarly: false, stripUnknown: true });
    if (body.error) return next({ status: 400, message: "Validation error", details: body.error.details });

    const doc = await addVitals({
      userId: req.user.id,
      bpSystolic: body.value.bpSystolic,
      bpDiastolic: body.value.bpDiastolic,
      sugar: body.value.sugar,
      weight: body.value.weight,
      notes: body.value.notes,
      measureDate: new Date(body.value.measureDate)
    });

    res.status(201).json(ok(doc));
  } catch (err) {
    next(err);
  }
};

export const listHandler = async (req, res, next) => {
  try {
    const page = Number(req.query.page || 1);
    const pageSize = Number(req.query.pageSize || 50);
    const result = await listVitals(req.user.id, page, pageSize);
    res.json(ok(result));
  } catch (err) {
    next(err);
  }
};