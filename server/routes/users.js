import { Router } from "express";
import db from "../db.js";
const router = Router();
router.get("/", (_req, res) => res.json(db.prepare("SELECT id,name,email FROM users ORDER BY name").all()));
export default router;