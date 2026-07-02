require('dotenv').config();
const express = require('express');
const sequelize = require('./config/sequelize');

const app = express();
app.use(express.json());

// Routes
app.use('/posts', require('./routes/posts.sequelize'));
app.use('/users', require('./routes/users.sequelize'));

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Blog API with Sequelize is running!' });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ erreur: err.message });
});

// Sync database and start server
const PORT = process.env.PORT || 3000;

sequelize.sync({ alter: true })
  .then(() => {
    console.log('✅ Database synced');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ Database sync error:', err);
  });

module.exports = app;