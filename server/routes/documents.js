import { Router } from "express";
import { v4 as uuid } from "uuid";
import db from "../db.js";
import { requireUser } from "../middleware/requireUser.js";
import { listForUser, canAccess, canEdit } from "../repositories/documentRepository.js";

const router = Router();
router.use(requireUser);

router.get("/", (req, res) => res.json(listForUser(req.userId)));

router.post("/", (req, res) => {
  const title = String(req.body.title || "Untitled document").trim().slice(0, 120);
  const id = uuid(), now = new Date().toISOString();
  db.prepare("INSERT INTO documents(id,title,content,owner_id,updated_at) VALUES(?,?,?,?,?)")
    .run(id, title || "Untitled document", "", req.userId, now);
  res.status(201).json(db.prepare("SELECT * FROM documents WHERE id=?").get(id));
});

router.get("/:id", (req, res) => {
  if (!canAccess(req.params.id, req.userId)) return res.status(404).json({ error: "Document not found or access denied." });
  const doc = db.prepare(`SELECT d.*,u.name AS owner_name FROM documents d JOIN users u ON u.id=d.owner_id WHERE d.id=?`).get(req.params.id);
  const shares = db.prepare(`SELECT u.id,u.name,u.email,s.permission FROM shares s JOIN users u ON u.id=s.user_id WHERE s.document_id=?`).all(req.params.id);
  res.json({ ...doc, shares, canEdit: canEdit(req.params.id, req.userId) });
});

router.patch("/:id", (req, res) => {
  if (!canAccess(req.params.id, req.userId)) return res.status(404).json({ error: "Document not found or access denied." });
  if (!canEdit(req.params.id, req.userId)) return res.status(403).json({ error: "You have view-only access." });
  const current = db.prepare("SELECT * FROM documents WHERE id=?").get(req.params.id);
  const title = req.body.title === undefined ? current.title : String(req.body.title).trim().slice(0,120);
  const content = req.body.content === undefined ? current.content : String(req.body.content);
  if (!title) return res.status(400).json({ error: "Document title cannot be empty." });
  db.prepare("UPDATE documents SET title=?,content=?,updated_at=? WHERE id=?")
    .run(title, content, new Date().toISOString(), req.params.id);
  res.json({ ok: true, updated_at: new Date().toISOString() });
});

router.post("/:id/share", (req, res) => {
  const doc = db.prepare("SELECT * FROM documents WHERE id=?").get(req.params.id);
  if (!doc || doc.owner_id !== req.userId) return res.status(403).json({ error: "Only the owner can manage sharing." });
  const email = String(req.body.email || "").trim().toLowerCase();
  const target = db.prepare("SELECT id FROM users WHERE lower(email)=?").get(email);
  if (!target) return res.status(404).json({ error: "User not found. Try ali@example.com or noor@example.com." });
  if (target.id === req.userId) return res.status(400).json({ error: "You already own this document." });
  db.prepare("INSERT INTO shares(document_id,user_id,permission) VALUES(?,?,?) ON CONFLICT(document_id,user_id) DO UPDATE SET permission=excluded.permission")
    .run(doc.id, target.id, req.body.permission === "viewer" ? "viewer" : "editor");
  res.status(201).json({ ok: true });
});

router.delete("/:id/share/:userId", (req, res) => {
  const doc = db.prepare("SELECT * FROM documents WHERE id=?").get(req.params.id);
  if (!doc || doc.owner_id !== req.userId) return res.status(403).json({ error: "Only the owner can manage sharing." });
  db.prepare("DELETE FROM shares WHERE document_id=? AND user_id=?").run(doc.id, req.params.userId);
  res.json({ ok: true });
});

export default router;