require('dotenv').config();
const pool = require('../src/db');

const categories = [
  'Electronics', 'Clothing', 'Books', 'Home', 
  'Sports', 'Toys', 'Beauty', 'Food'
];

async function seed() {
  console.log('Seeding 200,000 products...');

  const batchSize = 1000;
  const totalProducts = 200000;
  const batches = totalProducts / batchSize;

  for (let i = 0; i < batches; i++) {
    const values = [];
    const params = [];

    for (let j = 0; j < batchSize; j++) {
      const idx = i * batchSize + j;
      const category = categories[idx % categories.length];
      const price = (Math.random() * 990 + 10).toFixed(2);
      const name = `Product_${idx + 1}`;
      // spread timestamps across past 2 years so created_at is varied
      const createdAt = new Date(
        Date.now() - Math.random() * 1000 * 60 * 60 * 24 * 730
      );

      const base = j * 4;
 const updatedAt = new Date(
  createdAt.getTime() + Math.random() * 1000 * 60 * 60 * 24 * 30
);
params.push(name, category, price, createdAt, updatedAt);
values.push(
  `($${base + 1}, $${base + 2}, $${base + 3}, $${base + 4}, $${base + 5})`
);
    }

await pool.query(
  `INSERT INTO products (name, category, price, created_at, updated_at) VALUES ${values.join(',')}`,
  params
);

    if ((i + 1) % 10 === 0) {
      console.log(`Inserted ${(i + 1) * batchSize} products...`);
    }
  }

  console.log('Done! 200,000 products seeded.');
  await pool.end();
}

seed().catch(console.error);