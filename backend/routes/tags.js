const express = require('express');
const { getDb } = require('../config/database');

const router = express.Router();

// GET /api/tags - Get all tags with post counts
router.get('/', async (req, res) => {
  try {
    const db = getDb();

    const query = `
      SELECT 
        t.id,
        t.name,
        t.slug,
        COUNT(pt.post_id) as count
      FROM tags t
      LEFT JOIN post_tags pt ON t.id = pt.tag_id
      GROUP BY t.id, t.name, t.slug
      ORDER BY t.name ASC
    `;

    const [tags] = await db.query(query);

    res.json({
      success: true,
      tags
    });

  } catch (error) {
    console.error('Error fetching tags:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch tags'
    });
  }
});

module.exports = router;