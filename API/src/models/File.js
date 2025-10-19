import mongoose from "mongoose";

const FileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    fileUrl: { type: String, required: true },
    publicId: { type: String, required: true },
    filename: { type: String, required: true },
    mimeType: { type: String, required: true },
    type: { type: String, enum: ["lab", "xray", "ultrasound", "prescription", "other"], default: "other" },
    reportDate: { type: Date, required: true }
  },
  { timestamps: true }
);

export const File = mongoose.model("File", FileSchema);