import mongoose from "mongoose";

const VitalsSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    bpSystolic: { type: Number, min: 50, max: 250 },
    bpDiastolic: { type: Number, min: 30, max: 150 },
    sugar: { type: Number, min: 20, max: 600 },
    weight: { type: Number, min: 2, max: 500 },
    notes: { type: String, default: "" },
    measureDate: { type: Date, required: true }
  },
  { timestamps: true }
);

export const Vitals = mongoose.model("Vitals", VitalsSchema);