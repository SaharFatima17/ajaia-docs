import { Router } from "express";
import multer from "multer";
import { v4 as uuid } from "uuid";
import db from "../db.js";
import { requireUser } from "../middleware/requireUser.js";

const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 2 * 1024 * 1024 } });
router.post("/", requireUser, upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "Choose a .txt or .md file." });
  const name = req.file.originalname;
  if (!/\.(txt|md)$/i.test(name)) return res.status(415).json({ error: "Only .txt and .md files are supported." });
  const content = req.file.buffer.toString("utf8");
  const title = name.replace(/\.(txt|md)$/i, "").slice(0,120) || "Imported document";
  const id = uuid();
  db.prepare("INSERT INTO documents(id,title,content,owner_id,updated_at) VALUES(?,?,?,?,?)")
    .run(id, title, content, req.userId, new Date().toISOString());
  res.status(201).json({ id, title });
});
export default router;