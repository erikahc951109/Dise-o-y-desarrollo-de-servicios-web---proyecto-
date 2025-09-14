// routes/acrosticos.js - Rutas para crear, listar, ver y eliminar acrósticos
const express = require('express');
const db = require('../db');
const router = express.Router();

// Helper: palabras por defecto para generar líneas si no se provee texto
const defaultWords = [
  'Amor','Belleza','Cariño','Dedicación','Esfuerzo','Fuerza','Gracia','Honor',
  'Ilusión','Justicia','Lealtad','Magia','Nobleza','Optimismo','Pasión','Querer',
  'Respeto','Sabiduría','Talento','Unión','Valor','Bienestar','Calma','Dar'
];

// Genera un acróstico automáticamente a partir de 'name' y opcionalmente 'text'.
// Si 'text' se proporciona se usan sus palabras para mapear a las letras del nombre.
// Si no, se usan palabras por defecto en secuencia.
function generarAcrostico(name, text) {
  if (!name) return '';
  const letters = name.replace(/\s+/g,'').split('');
  const words = text && text.trim() ? text.split(/\s+/) : [];
  const lines = letters.map((L, i) => {
    const word = words[i] || defaultWords[i % defaultWords.length] || '';
    return `${L.toUpperCase()} - ${word}`;
  });
  return lines.join('\n');
}

// POST /api/acrosticos
// Body: { "name": "Ana", "text": "amor noble alegria" }  (text optional)
router.post('/', (req, res) => {
  const { name, text } = req.body;
  if (!name || typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({ error: 'El campo "name" es requerido.' });
  }
  const generated = generarAcrostico(name, text || '');
  const createdAt = new Date().toISOString();
  const query = 'INSERT INTO acrosticos (name, generated, created_at) VALUES (?, ?, ?)';
  db.run(query, [name.trim(), generated, createdAt], function(err) {
    if (err) return res.status(500).json({ error: 'Error al guardar acróstico.' });
    res.json({ id: this.lastID, name: name.trim(), generated, created_at: createdAt });
  });
});

// GET /api/acrosticos  -> lista todos
router.get('/', (req, res) => {
  db.all('SELECT id, name, generated, created_at FROM acrosticos ORDER BY id DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: 'Error al obtener acrósticos.' });
    res.json(rows);
  });
});

// GET /api/acrosticos/:id  -> obtener uno
router.get('/:id', (req, res) => {
  const id = req.params.id;
  db.get('SELECT id, name, generated, created_at FROM acrosticos WHERE id = ?', [id], (err, row) => {
    if (err) return res.status(500).json({ error: 'Error al obtener acróstico.' });
    if (!row) return res.status(404).json({ error: 'Acróstico no encontrado.' });
    res.json(row);
  });
});

// DELETE /api/acrosticos/:id  -> eliminar
router.delete('/:id', (req, res) => {
  const id = req.params.id;
  db.run('DELETE FROM acrosticos WHERE id = ?', [id], function(err) {
    if (err) return res.status(500).json({ error: 'Error al eliminar acróstico.' });
    if (this.changes === 0) return res.status(404).json({ error: 'Acróstico no encontrado.' });
    res.json({ message: 'Acróstico eliminado.' });
  });
});

module.exports = router;
