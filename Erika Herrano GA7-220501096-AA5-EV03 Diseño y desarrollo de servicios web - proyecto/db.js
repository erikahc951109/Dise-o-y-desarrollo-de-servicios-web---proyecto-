// db.js - Configuración de SQLite para Pluma Libre
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./pluma_libre.db');

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS acrosticos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    generated TEXT,
    created_at TEXT
  )`);
});

module.exports = db;
