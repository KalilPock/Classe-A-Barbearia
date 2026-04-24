const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all services
router.get('/', (req, res) => {
  db.all(`SELECT * FROM services`, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

module.exports = router;
