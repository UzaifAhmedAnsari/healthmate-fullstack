import { v2 as cloudinary } from "cloudinary";
import { env } from "../config/env.js";
import { File } from "../models/File.js";
import streamifier from "streamifier";


cloudinary.config({
  cloud_name: env.CLOUDINARY_CLOUD_NAME,
  api_key: env.CLOUDINARY_API_KEY,
  api_secret: env.CLOUDINARY_API_SECRET,
});

export const uploadReport = async ({ userId, buffer, filename, mimeType, type, reportDate }) => {
  try {
    console.log("📤 Uploading file to Cloudinary...");

    let cleanFilename = filename.replace(/\s+/g, "_").replace(/\.pdf\.pdf$/, ".pdf");
    const publicIdBase = `${env.CLOUDINARY_FOLDER}/${userId}/${Date.now()}_${cleanFilename}`;

    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          public_id: publicIdBase,
          resource_type: "auto",
        },
        (err, res) => {
          if (err) {
            console.error("❌ Cloudinary Upload Error:", err);
            return reject(err);
          }
          resolve(res);
        }
      );

      
      streamifier.createReadStream(buffer).pipe(stream);
    });

    const fileDoc = await File.create({
      userId,
      fileUrl: result.secure_url,
      publicId: result.public_id,
      filename,
      mimeType,
      type,
      reportDate,
    });
    console.log("New File ID:", fileDoc._id);

    console.log("✅ File uploaded successfully:", result.secure_url);
    return fileDoc;
  } catch (err) {
    console.error("🔥 uploadReport() failed:", err);
    throw new Error("File upload failed");
  }
};

export const listReports = async (userId, page = 1, pageSize = 20) => {
  const skip = (page - 1) * pageSize;
  const [items, total] = await Promise.all([
    File.find({ userId }).sort({ reportDate: -1, createdAt: -1 }).skip(skip).limit(pageSize),
    File.countDocuments({ userId }),
  ]);
  return { items, total, page, pageSize };
};

export const getReportByIdForUser = async (fileId, userId) => {
  const file = await File.findOne({ _id: fileId, userId });
  if (!file) throw { status: 404, message: "Report not found" };
  return file;
};