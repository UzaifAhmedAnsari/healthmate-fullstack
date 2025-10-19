import fetch from "cross-fetch";
import { env } from "../config/env.js";
import { AiInsight } from "../models/AiInsight.js";
import { File } from "../models/File.js";

const buildPrompt = (type, filename) => `
You are HealthMate, an AI health companion.
Task:
- Analyze the attached medical report (type: ${type}, filename: ${filename})
- Provide:
  1) English summary (simple, patient-friendly) based ONLY on the actual values in this specific report
  2) Roman Urdu summary (clear, patient-friendly) based ONLY on the actual values in this specific report
  3) Highlights of abnormal values (bullet list) with ACTUAL values from this report
  4) 3-5 questions to ask doctor based on ACTUAL findings in this report
  5) Food suggestions (avoid and better options) based on ACTUAL issues found in this report
  6) Simple home remedies based on ACTUAL conditions found in this report
IMPORTANT:
- Your analysis MUST be specific to THIS report only. DO NOT provide generic health advice.
- If you cannot read specific values or access the file, return: "I cannot read this specific report clearly" for all fields except the disclaimer.
- Mention ACTUAL values found or state "All values normal" if no abnormalities are detected.
Mandatory disclaimer: "AI is for understanding only, not for medical advice."
Output as JSON with keys:
{ "englishSummary": "...", "urduSummary": "...", "highlights": ["..."], "doctorQuestions": ["..."], "dietSuggestions": ["..."], "homeRemedies": ["..."], "disclaimer": "..." }
`;

export const analyzeReport = async ({ userId, fileId }) => {
  const file = await File.findOne({ _id: fileId, userId });
  if (!file) throw { status: 404, message: "Report not found" };

 
  const response = await fetch(file.fileUrl);
  if (!response.ok) throw { status: 502, message: "Failed to fetch file from storage" };
  const buffer = await response.arrayBuffer();
  const base64Data = Buffer.from(buffer).toString('base64');

  
  const promptText = buildPrompt(file.type, file.filename); 

  const resp = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${env.GEMINI_MODEL}:generateContent?key=${env.GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                inlineData: {
                  mimeType: file.mimeType, 
                  data: base64Data
                }
              },
              { text: promptText }
            ]
          }
        ],
        generationConfig: { temperature: 0.3, responseMimeType: "application/json" }
      })
    }
  );

  if (!resp.ok) {
    const txt = await resp.text();
    console.error(`Gemini API error: ${txt}`);
    throw { status: 502, message: "Gemini error", details: txt };
  }

  const data = await resp.json();
  const candidates = data?.candidates || [];
  const text = candidates[0]?.content?.parts?.[0]?.text || "{}";
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch (e) {
    console.error(`Parsing error: ${e.message}, Raw text: ${text}`);
    throw { status: 500, message: "AI parsing failed" };
  }


  if (parsed.englishSummary === "I cannot read this specific report clearly" ||
      (parsed.highlights.length === 0 && !parsed.englishSummary.includes("All values normal"))) {
    throw { status: 400, message: "Unable to extract specific insights from this report" };
  }

  const insight = await AiInsight.create({
    fileId: file.id,
    userId,
    englishSummary: parsed.englishSummary,
    urduSummary: parsed.urduSummary,
    highlights: parsed.highlights || [],
    doctorQuestions: parsed.doctorQuestions || [],
    dietSuggestions: parsed.dietSuggestions || [],
    homeRemedies: parsed.homeRemedies || [],
    disclaimer: parsed.disclaimer || "AI is for understanding only, not for medical advice."
  });

  return insight;
};

export const getInsightByFile = async (userId, fileId) => {
  const insight = await AiInsight.findOne({ fileId, userId });
  return insight;
};