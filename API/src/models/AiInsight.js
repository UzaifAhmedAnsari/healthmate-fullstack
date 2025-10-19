import mongoose from "mongoose";

const AiInsightSchema = new mongoose.Schema(
  {
    fileId: { type: mongoose.Schema.Types.ObjectId, ref: "File", required: true, index: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    englishSummary: { type: String, required: true },
    urduSummary: { type: String, required: true },
    highlights: [{ type: String }],
    doctorQuestions: [{ type: String }],
    dietSuggestions: [{ type: String }],
    homeRemedies: [{ type: String }],
    disclaimer: { type: String, default: "AI is for understanding only, not for medical advice." }
  },
  { timestamps: true }
);

export const AiInsight = mongoose.model("AiInsight", AiInsightSchema);