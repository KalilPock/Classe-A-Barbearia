const express = require('express');
const router = express.Router();
const db = require('../db');

// Book an appointment
router.post('/', (req, res) => {
  const { client_id, barber_id, service_id, appointment_date, appointment_time } = req.body;

  if (!client_id || !barber_id || !service_id || !appointment_date || !appointment_time) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // Check if slot is already booked for that barber
  db.get(
    `SELECT id FROM appointments WHERE barber_id = ? AND appointment_date = ? AND appointment_time = ? AND status != 'cancelled'`,
    [barber_id, appointment_date, appointment_time],
    (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      if (row) return res.status(400).json({ error: 'This time slot is already booked.' });

      db.run(
        `INSERT INTO appointments (client_id, barber_id, service_id, appointment_date, appointment_time) VALUES (?, ?, ?, ?, ?)`,
        [client_id, barber_id, service_id, appointment_date, appointment_time],
        function (err) {
          if (err) return res.status(500).json({ error: err.message });
          res.status(201).json({ id: this.lastID, client_id, barber_id, service_id, appointment_date, appointment_time });
        }
      );
    }
  );
});

// Get appointments for a specific client
router.get('/client/:id', (req, res) => {
  const query = `
    SELECT a.id, a.appointment_date, a.appointment_time, a.status,
           b.name as barber_name, s.name as service_name, s.price
    FROM appointments a
    JOIN users b ON a.barber_id = b.id
    JOIN services s ON a.service_id = s.id
    WHERE a.client_id = ?
    ORDER BY a.appointment_date, a.appointment_time
  `;
  db.all(query, [req.params.id], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Get appointments for a specific barber by date
router.get('/barber/:id', (req, res) => {
  const date = req.query.date; // Optional filter by date

  let query = `
    SELECT a.id, a.appointment_date, a.appointment_time, a.status,
           c.name as client_name, s.name as service_name
    FROM appointments a
    JOIN users c ON a.client_id = c.id
    JOIN services s ON a.service_id = s.id
    WHERE a.barber_id = ?
  `;
  const params = [req.params.id];

  if (date) {
    query += ` AND a.appointment_date = ?`;
    params.push(date);
  }

  query += ` ORDER BY a.appointment_date, a.appointment_time`;

  db.all(query, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

module.exports = router;
