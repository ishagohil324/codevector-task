require('dotenv').config();
const pool = require('../src/db');

async function createTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      price NUMERIC(10, 2) NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE INDEX IF NOT EXISTS idx_products_created_at 
      ON products(created_at DESC);

    CREATE INDEX IF NOT EXISTS idx_products_category_created_at 
      ON products(category, created_at DESC);
  `);

  console.log('Table and indexes created!');
  await pool.end();
}

createTable().catch(console.error);