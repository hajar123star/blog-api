require('dotenv').config();
const express = require('express');
const app = express();

app.use(express.json());

// Routes
app.use('/posts', require('./routes/posts'));
app.use('/users', require('./routes/users'));

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Blog API is running!' });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ erreur: err.message });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});