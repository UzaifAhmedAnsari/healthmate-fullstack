import { createServer } from "http";
import app from "./app.js";
import "./config/db.js";
import { env } from "./config/env.js";

const server = createServer(app);

server.listen(env.PORT, () => {
  console.log(`HealthMate API running on port ${env.PORT}`);
});