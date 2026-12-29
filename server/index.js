import express from "express";
import cors from "cors";
import path from "node:path";
import { fileURLToPath } from "node:url";
import users from "./routes/users.js";
import documents from "./routes/documents.js";
import upload from "./routes/upload.js";

const app = express();
const port = process.env.PORT || 4000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(cors());
app.use(express.json({ limit: "3mb" }));
app.get("/api/health", (_req,res) => res.json({ status: "ok" }));
app.use("/api/users", users);
app.use("/api/documents", documents);
app.use("/api/upload", upload);

if (process.env.NODE_ENV === "production") {
  const dist = path.resolve(__dirname, "../dist");
  app.use(express.static(dist));
  app.get("*", (_req,res) => res.sendFile(path.join(dist,"index.html")));
}
app.listen(port, () => console.log(`Ajaia Docs API listening on ${port}`));