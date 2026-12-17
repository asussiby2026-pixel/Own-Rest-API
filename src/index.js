require('dotenv').config();
const express = require('express');
const authorsRouter = require('./routes/authors');
const categoriesRouter = require('./routes/categories');
const booksRouter = require('./routes/books');
const { handleError } = require('./utils/http');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Own Rest API with Express and Prisma is running!',
    resources: {
      authors: '/api/authors',
      categories: '/api/categories',
      books: '/api/books',
    },
  });
});

app.use('/api/authors', authorsRouter);
app.use('/api/categories', categoriesRouter);
app.use('/api/books', booksRouter);

app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found.` });
});

app.use((err, req, res, next) => {
  handleError(err, res);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
