const express = require('express');
const { getDb } = require('../config/database');

const router = express.Router();

// GET /api/categories - Get all categories with post counts
router.get('/', async (req, res) => {
  try {
    const db = getDb();

    const query = `
      SELECT 
        c.id,
        c.name,
        c.slug,
        COUNT(p.id) as count
      FROM categories c
      LEFT JOIN posts p ON c.id = p.category_id
      GROUP BY c.id, c.name, c.slug
      ORDER BY c.name ASC
    `;

    const [categories] = await db.query(query);

    res.json({
      success: true,
      categories
    });

  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch categories'
    });
  }
});

module.exports = router;