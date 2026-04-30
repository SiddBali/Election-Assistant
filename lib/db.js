import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, '..', 'election.db');

let db;

export function getDatabase() {
  if (!db) {
    db = new Database(dbPath);
    db.pragma('journal_mode = WAL');
    initializeDatabase();
  }
  return db;
}

function initializeDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS user_progress (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      page TEXT NOT NULL,
      completed BOOLEAN DEFAULT 0,
      progress_data TEXT,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id),
      UNIQUE(user_id, page)
    );

    CREATE TABLE IF NOT EXISTS user_votes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      election_type TEXT NOT NULL,
      vote_data TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    );
  `);
}

export function createUser(email, name, password) {
  const db = getDatabase();
  try {
    const stmt = db.prepare(
      'INSERT INTO users (email, name, password) VALUES (?, ?, ?)'
    );
    const result = stmt.run(email, name, password);
    return { id: result.lastInsertRowid, email, name };
  } catch (error) {
    if (error.message.includes('UNIQUE constraint failed')) {
      throw new Error('Email already exists');
    }
    throw error;
  }
}

export function getUserByEmail(email) {
  const db = getDatabase();
  const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
  return stmt.get(email);
}

export function getUserById(id) {
  const db = getDatabase();
  const stmt = db.prepare('SELECT * FROM users WHERE id = ?');
  return stmt.get(id);
}

export function saveUserProgress(userId, page, progressData) {
  const db = getDatabase();
  const stmt = db.prepare(`
    INSERT INTO user_progress (user_id, page, progress_data, completed)
    VALUES (?, ?, ?, 1)
    ON CONFLICT(user_id, page) 
    DO UPDATE SET progress_data = excluded.progress_data, updated_at = CURRENT_TIMESTAMP
  `);
  return stmt.run(userId, page, JSON.stringify(progressData));
}

export function getUserProgress(userId, page) {
  const db = getDatabase();
  const stmt = db.prepare('SELECT progress_data FROM user_progress WHERE user_id = ? AND page = ?');
  const result = stmt.get(userId, page);
  return result ? JSON.parse(result.progress_data) : null;
}

export function saveUserVote(userId, electionType, voteData) {
  const db = getDatabase();
  const stmt = db.prepare(
    'INSERT INTO user_votes (user_id, election_type, vote_data) VALUES (?, ?, ?)'
  );
  return stmt.run(userId, electionType, JSON.stringify(voteData));
}

export function getUserVotes(userId) {
  const db = getDatabase();
  const stmt = db.prepare('SELECT * FROM user_votes WHERE user_id = ? ORDER BY created_at DESC');
  return stmt.all(userId);
}
