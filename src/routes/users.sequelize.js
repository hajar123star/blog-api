const express = require('express');
const router = express.Router();
const { Post, User } = require('../models');

// GET /users/:id/posts — Posts d'un utilisateur
router.get('/:id/posts', async (req, res, next) => {
  try {
    const posts = await Post.findAll({
      where: { userId: req.params.id },
      include: [{ model: User, as: 'user', attributes: ['nom'] }],
      order: [['created_at', 'DESC']],
    });
    res.json(posts);
  } catch (err) {
    next(err);
  }
});

module.exports = router;