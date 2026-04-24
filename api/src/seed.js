const db = require('./db');
const bcrypt = require('bcryptjs');

const seedDatabase = async () => {
  console.log('Seeding database...');

  const salt = await bcrypt.genSalt(10);
  const hashBarber1 = await bcrypt.hash('123456', salt);
  const hashBarber2 = await bcrypt.hash('123456', salt);

  db.serialize(() => {
    // Clear existing data
    db.run('DELETE FROM appointments');
    db.run('DELETE FROM services');
    db.run('DELETE FROM users');

    // Insert dummy barbers
    const insertUser = db.prepare(`INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)`);
    insertUser.run('João Barbeiro', 'joao@barbearia.com', hashBarber1, 'barber');
    insertUser.run('Carlos Barbeiro', 'carlos@barbearia.com', hashBarber2, 'barber');

    // Insert dummy client
    const hashClient = bcrypt.hashSync('123456', bcrypt.genSaltSync(10));
    insertUser.run('Cliente Teste', 'cliente@teste.com', hashClient, 'client');
    insertUser.finalize();

    // Insert dummy services
    const insertService = db.prepare(`INSERT INTO services (name, description, duration_minutes, price) VALUES (?, ?, ?, ?)`);
    insertService.run('Corte Masculino', 'Corte de cabelo tradicional com máquina ou tesoura', 60, 40.00);
    insertService.run('Barba', 'Aparar e alinhar a barba com toalha quente', 60, 30.00);
    insertService.run('Corte + Barba', 'Combo de corte e barba', 60, 65.00);
    insertService.finalize();

    console.log('Database seeded successfully!');
  });
};

seedDatabase();
