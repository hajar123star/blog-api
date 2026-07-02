const { body, validationResult } = require('express-validator');

const validerPost = [
  body('titre')
    .trim()
    .notEmpty().withMessage('Le titre est requis')
    .isLength({ min: 5 }).withMessage('Le titre doit contenir au moins 5 caractères'),
  
  body('contenu')
    .trim()
    .notEmpty().withMessage('Le contenu est requis')
    .isLength({ min: 10 }).withMessage('Le contenu doit contenir au moins 10 caractères'),
  
  body('user_id')
    .notEmpty().withMessage('L\'ID utilisateur est requis')
    .isInt({ min: 1 }).withMessage('L\'ID utilisateur doit être un entier positif'),
  
  body('publie')
    .optional()
    .isBoolean().withMessage('Le champ publie doit être un booléen')
];

// Middleware pour vérifier les erreurs de validation
const verifierValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      erreurs: errors.array().map(err => ({
        champ: err.path,
        message: err.msg
      }))
    });
  }
  next();
};

module.exports = { validerPost, verifierValidation };