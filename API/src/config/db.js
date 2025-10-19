import mongoose from "mongoose";
import { env } from "./env.js";

mongoose
  .connect(env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => {
    console.error("MongoDB error", err);
    process.exit(1);
  });