const errorHandler = (err, req, res, next) => {
  console.error('Erreur:', err);
  
  // Erreur MySQL
  if (err.code === 'ER_NO_REFERENCED_ROW_2') {
    return res.status(400).json({ 
      erreur: 'L\'utilisateur ou le post référencé n\'existe pas' 
    });
  }
  
  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ 
      erreur: 'Cette donnée existe déjà' 
    });
  }

  res.status(err.status || 500).json({
    erreur: err.message || 'Erreur interne du serveur'
  });
};

module.exports = errorHandler;