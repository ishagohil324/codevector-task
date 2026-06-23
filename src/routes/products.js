const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
  try {
    const { category, cursor, limit = 20 } = req.query;
    const pageLimit = Math.min(parseInt(limit), 100);

    const conditions = [];
    const params = [];
    let paramIndex = 1;

    // cursor = "created_at__id" combined
    if (cursor) {
      const [cursorTime, cursorId] = cursor.split('__');
      conditions.push(
        `(created_at, id::text) < ($${paramIndex++}, $${paramIndex++})`
      );
      params.push(new Date(cursorTime), cursorId);
    }

    if (category && category !== 'all') {
      conditions.push(`category = $${paramIndex++}`);
      params.push(category);
    }

    const whereClause = conditions.length
      ? `WHERE ${conditions.join(' AND ')}`
      : '';

    params.push(pageLimit + 1);

    const query = `
      SELECT id, name, category, price, created_at, updated_at
      FROM products
      ${whereClause}
      ORDER BY created_at DESC, id DESC
      LIMIT $${paramIndex}
    `;

    const result = await pool.query(query, params);
    const rows = result.rows;

    const hasNextPage = rows.length > pageLimit;
    const data = hasNextPage ? rows.slice(0, pageLimit) : rows;

    const lastItem = data[data.length - 1];
    const nextCursor = hasNextPage
      ? `${lastItem.created_at.toISOString()}__${lastItem.id}`
      : null;

    res.json({ data, nextCursor, hasNextPage });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;