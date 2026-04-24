const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./routes/auth');
const barbersRoutes = require('./routes/barbers');
const servicesRoutes = require('./routes/services');
const appointmentsRoutes = require('./routes/appointments');

app.use('/api/auth', authRoutes);
app.use('/api/barbers', barbersRoutes);
app.use('/api/services', servicesRoutes);
app.use('/api/appointments', appointmentsRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Classe-A-Barbearia API' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
