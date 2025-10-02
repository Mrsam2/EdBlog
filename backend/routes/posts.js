const express = require('express');
const { getDb } = require('../config/database');

const router = express.Router();

// GET /api/posts - Get all posts with pagination and search
router.get('/', async (req, res) => {
  try {
    const { page = 1, pageSize = 6, search = '' } = req.query;
    const offset = (page - 1) * pageSize;

    const db = getDb();

    let whereClause = '';
    let queryParams = [];

    if (search) {
      whereClause = 'WHERE p.title LIKE ? OR p.excerpt LIKE ? OR p.content LIKE ?';
      const searchTerm = `%${search}%`;
      queryParams = [searchTerm, searchTerm, searchTerm];
    }

    // Get posts with category information
    const postsQuery = `
      SELECT 
        p.id,
        p.slug,
        p.title,
        p.excerpt,
        p.cover_image,
        p.author,
        p.published_at,
        c.name as category_name,
        c.slug as category_slug
      FROM posts p
      LEFT JOIN categories c ON p.category_id = c.id
      ${whereClause}
      ORDER BY p.published_at DESC
      LIMIT ? OFFSET ?
    `;

    const [posts] = await db.query(postsQuery, [...queryParams, parseInt(pageSize), offset]);

    // Get total count
    const countQuery = `
      SELECT COUNT(*) as total 
      FROM posts p 
      ${whereClause}
    `;

    const [countResult] = await db.query(countQuery, queryParams);
    const total = countResult[0].total;

    res.json({
      success: true,
      posts,
      total,
      page: parseInt(page),
      pageSize: parseInt(pageSize),
      totalPages: Math.ceil(total / pageSize)
    });

  } catch (error) {
    console.error('Error fetching posts:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch posts'
    });
  }
});

// GET /api/posts/:slug - Get single post by slug
router.get('/:slug', async (req, res) => {
  try {
    const { slug } = req.params;
    const db = getDb();

    const query = `
      SELECT 
        p.id,
        p.slug,
        p.title,
        p.excerpt,
        p.content,
        p.cover_image,
        p.author,
        p.published_at,
        c.name as category_name,
        c.slug as category_slug
      FROM posts p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.slug = ?
      LIMIT 1
    `;

    const [rows] = await db.query(query, [slug]);

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    res.json({
      success: true,
      post: rows[0]
    });

  } catch (error) {
    console.error('Error fetching post:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch post'
    });
  }
});

// GET /api/posts/category/:categorySlug - Get posts by category
router.get('/category/:categorySlug', async (req, res) => {
  try {
    const { categorySlug } = req.params;
    const db = getDb();

    const query = `
      SELECT 
        p.id,
        p.slug,
        p.title,
        p.excerpt,
        p.cover_image,
        p.author,
        p.published_at,
        c.name as category_name,
        c.slug as category_slug
      FROM posts p
      INNER JOIN categories c ON p.category_id = c.id
      WHERE c.slug = ?
      ORDER BY p.published_at DESC
    `;

    const [posts] = await db.query(query, [categorySlug]);

    res.json({
      success: true,
      posts,
      category: categorySlug
    });

  } catch (error) {
    console.error('Error fetching posts by category:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch posts by category'
    });
  }
});

// GET /api/posts/tag/:tagSlug - Get posts by tag
router.get('/tag/:tagSlug', async (req, res) => {
  try {
    const { tagSlug } = req.params;
    const db = getDb();

    const query = `
      SELECT DISTINCT
        p.id,
        p.slug,
        p.title,
        p.excerpt,
        p.cover_image,
        p.author,
        p.published_at,
        c.name as category_name,
        c.slug as category_slug
      FROM posts p
      LEFT JOIN categories c ON p.category_id = c.id
      INNER JOIN post_tags pt ON p.id = pt.post_id
      INNER JOIN tags t ON pt.tag_id = t.id
      WHERE t.slug = ?
      ORDER BY p.published_at DESC
    `;

    const [posts] = await db.query(query, [tagSlug]);

    res.json({
      success: true,
      posts,
      tag: tagSlug
    });

  } catch (error) {
    console.error('Error fetching posts by tag:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch posts by tag'
    });
  }
});

module.exports = router;