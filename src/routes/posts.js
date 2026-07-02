const express = require('express');
const router = express.Router();
const postsController = require('../controllers/posts');
const { validerPost, verifierValidation } = require('../middlewares/validators/post');

// GET /posts - Tous les posts publiés
router.get('/', postsController.getAll);

// GET /posts/:id - Un post avec ses commentaires
router.get('/:id', postsController.getById);

// POST /posts - Créer un post (avec validation)
router.post('/', validerPost, verifierValidation, postsController.create);

// DELETE /posts/:id - Supprimer un post
router.delete('/:id', postsController.remove);

module.exports = router;