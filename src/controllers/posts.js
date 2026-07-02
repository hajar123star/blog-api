const pool = require('../config/db');

// GET /posts - Tous les posts publiés avec le nom de l'auteur
async function getAll(req, res, next) {
  try {
    const [rows] = await pool.query(`
      SELECT 
        posts.id,
        posts.titre,
        posts.contenu,
        posts.publie,
        posts.created_at,
        users.nom AS auteur
      FROM posts
      JOIN users ON posts.user_id = users.id
      WHERE posts.publie = TRUE
      ORDER BY posts.created_at DESC
    `);
    
    res.json({
      total: rows.length,
      posts: rows
    });
  } catch (err) { 
    next(err); 
  }
}

// GET /posts/:id - Un post avec ses commentaires
async function getById(req, res, next) {
  try {
    const postId = req.params.id;
    
    // Récupérer le post avec son auteur
    const [postRows] = await pool.query(`
      SELECT 
        posts.id,
        posts.titre,
        posts.contenu,
        posts.publie,
        posts.created_at,
        users.nom AS auteur
      FROM posts
      JOIN users ON posts.user_id = users.id
      WHERE posts.id = ?
    `, [postId]);
    
    // Si post introuvable → 404
    if (postRows.length === 0) {
      return res.status(404).json({ 
        erreur: 'Post non trouvé' 
      });
    }
    
    const post = postRows[0];
    
    // Récupérer les commentaires du post avec le nom du commentateur
    const [commentRows] = await pool.query(`
      SELECT 
        comments.id,
        comments.texte,
        comments.created_at,
        users.nom AS commentateur
      FROM comments
      JOIN users ON comments.user_id = users.id
      WHERE comments.post_id = ?
      ORDER BY comments.created_at ASC
    `, [postId]);
    
    // Répondre avec le post et ses commentaires
    res.json({
      ...post,
      commentaires: commentRows
    });
    
  } catch (err) { 
    next(err); 
  }
}

// POST /posts - Créer un post
async function create(req, res, next) {
  try {
    const { titre, contenu, user_id, publie = false } = req.body;
    
    const [result] = await pool.query(
      'INSERT INTO posts (titre, contenu, publie, user_id) VALUES (?, ?, ?, ?)',
      [titre, contenu, publie, user_id]
    );
    
    // Récupérer le post créé avec l'auteur
    const [rows] = await pool.query(`
      SELECT 
        posts.*,
        users.nom AS auteur
      FROM posts
      JOIN users ON posts.user_id = users.id
      WHERE posts.id = ?
    `, [result.insertId]);
    
    res.status(201).json({
      message: 'Post créé avec succès',
      post: rows[0]
    });
    
  } catch (err) { 
    next(err); 
  }
}

// DELETE /posts/:id - Supprimer un post
async function remove(req, res, next) {
  try {
    const postId = req.params.id;
    
    // Vérifier si des commentaires existent pour ce post
    const [countRows] = await pool.query(
      'SELECT COUNT(*) AS nb_commentaires FROM comments WHERE post_id = ?',
      [postId]
    );
    
    const nbCommentaires = countRows[0].nb_commentaires;
    
    // Si oui → 409 Conflict
    if (nbCommentaires > 0) {
      return res.status(409).json({ 
        erreur: 'Impossible de supprimer un post avec des commentaires',
        commentaires_associes: nbCommentaires
      });
    }
    
    // Vérifier si le post existe
    const [postRows] = await pool.query(
      'SELECT id FROM posts WHERE id = ?',
      [postId]
    );
    
    if (postRows.length === 0) {
      return res.status(404).json({ 
        erreur: 'Post non trouvé' 
      });
    }
    
    // Supprimer le post
    await pool.query('DELETE FROM posts WHERE id = ?', [postId]);
    
    res.status(204).send();
    
  } catch (err) { 
    next(err); 
  }
}

// GET /users/:id/posts - Posts d'un utilisateur
async function getByUser(req, res, next) {
  try {
    const userId = req.params.id;
    
    const [rows] = await pool.query(`
      SELECT 
        posts.id,
        posts.titre,
        posts.contenu,
        posts.publie,
        posts.created_at,
        users.nom AS auteur
      FROM posts
      JOIN users ON posts.user_id = users.id
      WHERE posts.user_id = ?
      ORDER BY posts.created_at DESC
    `, [userId]);
    
    res.json({
      utilisateur_id: userId,
      total: rows.length,
      posts: rows
    });
    
  } catch (err) { 
    next(err); 
  }
}

module.exports = { getAll, getById, create, remove, getByUser };