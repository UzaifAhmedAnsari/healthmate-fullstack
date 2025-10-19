import { Vitals } from "../models/Vitals.js";

export const addVitals = async ({ userId, bpSystolic, bpDiastolic, sugar, weight, notes, measureDate }) => {
  const doc = await Vitals.create({ userId, bpSystolic, bpDiastolic, sugar, weight, notes, measureDate });
  return doc;
};

export const listVitals = async (userId, page = 1, pageSize = 50) => {
  const skip = (page - 1) * pageSize;
  const [items, total] = await Promise.all([
    Vitals.find({ userId }).sort({ measureDate: -1, createdAt: -1 }).skip(skip).limit(pageSize),
    Vitals.countDocuments({ userId })
  ]);
  return { items, total, page, pageSize };
};