import test from "node:test";
import assert from "node:assert/strict";
import { canAccess, canEdit } from "../server/repositories/documentRepository.js";
import db from "../server/db.js";

test("owner and shared editor can access; unrelated user cannot", () => {
  const id = "test-doc-access";
  db.prepare("INSERT OR REPLACE INTO documents(id,title,content,owner_id,updated_at) VALUES(?,?,?,?,?)")
    .run(id, "Test", "", "u-sahar", new Date().toISOString());
  db.prepare("INSERT OR REPLACE INTO shares(document_id,user_id,permission) VALUES(?,?,?)")
    .run(id, "u-ali", "editor");
  assert.equal(canAccess(id, "u-sahar"), true);
  assert.equal(canAccess(id, "u-ali"), true);
  assert.equal(canAccess(id, "u-noor"), false);
  assert.equal(canEdit(id, "u-ali"), true);
  db.prepare("DELETE FROM documents WHERE id=?").run(id);
});