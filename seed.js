import { db } from './database.js';

const seedData = [
  { name: 'Laptop', price: 1200 },
  { name: 'Phone', price: 650 },
  { name: 'Headphones', price: 120 }
];

async function seedDatabase() {
  try {
    await db.remove({}, { multi: true });
    await db.insert(seedData);
    console.log('Database successfully seeded.');
  } catch (err) {
    console.error('Seeding failed:', err);
  }
}

seedDatabase();