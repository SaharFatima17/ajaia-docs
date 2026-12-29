
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";

const dataDir = process.env.DATA_DIR || path.resolve("data");

fs.mkdirSync(dataDir, { recursive: true });

const db = new DatabaseSync(
  path.join(dataDir, "ajaia.sqlite")
);

db.exec(`
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS documents (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL DEFAULT '',
  owner_id TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY(owner_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS shares (
  document_id TEXT NOT NULL,
  user_id TEXT NOT NULL,
  permission TEXT NOT NULL DEFAULT 'editor',
  PRIMARY KEY(document_id, user_id),
  FOREIGN KEY(document_id) REFERENCES documents(id)
    ON DELETE CASCADE,
  FOREIGN KEY(user_id) REFERENCES users(id)
);
`);

const count = db
  .prepare("SELECT COUNT(*) AS n FROM users")
  .get().n;

if (!count) {
  const insert = db.prepare(
    "INSERT INTO users(id, name, email) VALUES(?, ?, ?)"
  );

  insert.run("u-sahar", "Sahar Fatima", "sahar@example.com");
  insert.run("u-ali", "Ali Khan", "ali@example.com");
  insert.run("u-noor", "Noor Ahmed", "noor@example.com");
}

export default db;
