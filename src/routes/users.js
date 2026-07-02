const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// GET /users/:id/posts - Posts d'un utilisateur
router.get('/:id/posts', async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT * FROM posts WHERE user_id = ? ORDER BY created_at DESC`,
      [req.params.id]
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

module.exports = router;