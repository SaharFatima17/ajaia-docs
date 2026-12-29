import db from "../db.js";

export function listForUser(userId) {
  return db.prepare(`
    SELECT d.*, u.name AS owner_name,
      CASE WHEN d.owner_id = ? THEN 'owned' ELSE 'shared' END AS relationship
    FROM documents d JOIN users u ON u.id=d.owner_id
    WHERE d.owner_id=? OR EXISTS (
      SELECT 1 FROM shares s WHERE s.document_id=d.id AND s.user_id=?
    ) ORDER BY d.updated_at DESC
  `).all(userId, userId, userId);
}
export function canAccess(documentId, userId) {
  return !!db.prepare(`SELECT 1 FROM documents d WHERE d.id=? AND
    (d.owner_id=? OR EXISTS (SELECT 1 FROM shares s WHERE s.document_id=d.id AND s.user_id=?))`)
    .get(documentId, userId, userId);
}
export function canEdit(documentId, userId) {
  const row = db.prepare(`SELECT d.owner_id, s.permission FROM documents d
    LEFT JOIN shares s ON s.document_id=d.id AND s.user_id=? WHERE d.id=?`).get(userId, documentId);
  return !!row && (row.owner_id === userId || row.permission === "editor");
}