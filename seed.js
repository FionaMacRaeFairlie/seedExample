// import { db } from './database.js';

// const seedData = [
//   { name: 'Laptop', price: 1200 },
//   { name: 'Phone', price: 650 },
//   { name: 'Headphones', price: 120 }
// ];

// async function seedDatabase() {
//   try {
//     await db.remove({}, { multi: true });
//     await db.insert(seedData);
//     console.log('Database successfully seeded.');
//   } catch (err) {
//     console.error('Seeding failed:', err);
//   }
// }

// seedDatabase();

import { db } from "./database.js";

const items = [
  {
    name: "Laptop Pro 15",
    category: "Computers",
    price: 1499,
    stock: 12,
    description: "High‑end laptop with 15-inch display and 16GB RAM.",
    createdAt: new Date(),
  },
  {
    name: "Laptop Air 13",
    category: "Computers",
    price: 999,
    stock: 20,
    description: "Lightweight ultrabook designed for portability.",
    createdAt: new Date(),
  },
  {
    name: "Noise‑Cancelling Headphones",
    category: "Audio",
    price: 199,
    stock: 34,
    description: "Wireless headphones with adaptive noise cancellation.",
    createdAt: new Date(),
  },
  {
    name: "Bluetooth Speaker Mini",
    category: "Audio",
    price: 49,
    stock: 50,
    description: "Compact portable speaker with surprising bass.",
    createdAt: new Date(),
  },
  {
    name: "Smartphone X",
    category: "Mobile",
    price: 799,
    stock: 18,
    description: "5G smartphone with edge‑to‑edge OLED display.",
    createdAt: new Date(),
  },
  {
    name: "Smartphone X Lite",
    category: "Mobile",
    price: 499,
    stock: 25,
    description: "Affordable version with excellent battery life.",
    createdAt: new Date(),
  },
  {
    name: "USB‑C Charging Cable",
    category: "Accessories",
    price: 12,
    stock: 120,
    description: "Durable braided cable (1m).",
    createdAt: new Date(),
  },
  {
    name: "Wireless Mouse",
    category: "Accessories",
    price: 29,
    stock: 60,
    description: "Ergonomic wireless mouse suitable for office use.",
    createdAt: new Date(),
  },
  {
    name: "Mechanical Keyboard",
    category: "Accessories",
    price: 89,
    stock: 40,
    description: "RGB backlit mechanical keyboard with blue switches.",
    createdAt: new Date(),
  },
  {
    name: "4K Monitor 27”",
    category: "Displays",
    price: 349,
    stock: 10,
    description: "Crisp 4K monitor ideal for detailed creative work.",
    createdAt: new Date(),
  },
  {
    name: "1080p Monitor 24”",
    category: "Displays",
    price: 129,
    stock: 22,
    description: "Budget‑friendly monitor with great colour reproduction.",
    createdAt: new Date(),
  },
];

async function seedDatabase() {
  try {
    console.log("Clearing existing data...");
    await db.remove({}, { multi: true });

    console.log("Inserting new seed data...");
    await db.insert(items);

    console.log("✔ Database successfully seeded with", items.length, "items.");
  } catch (err) {
    console.error(" Seeding failed:", err);
  }
}

seedDatabase();
