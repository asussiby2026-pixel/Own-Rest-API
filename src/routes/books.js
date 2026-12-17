const express = require('express');
const prisma = require('../prisma');
const { parseId, asyncHandler } = require('../utils/http');

const router = express.Router();

function parseOptionalInt(value) {
  if (value === undefined || value === null || value === '') return null;
  const parsed = Number(value);
  return Number.isInteger(parsed) ? parsed : NaN;
}

function parseOptionalFloat(value) {
  if (value === undefined || value === null || value === '') return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : NaN;
}

// GET /api/books - List all books
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const books = await prisma.book.findMany({
      include: {
        author: true,
        category: true,
      },
      orderBy: { id: 'asc' },
    });
    res.json(books);
  })
);

// GET /api/books/:id - Get a single book by ID
router.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: 'Invalid book ID.' });
    }

    const book = await prisma.book.findUnique({
      where: { id },
      include: {
        author: true,
        category: true,
      },
    });

    if (!book) {
      return res.status(404).json({ error: 'Book not found.' });
    }

    res.json(book);
  })
);

// POST /api/books - Create a new book
router.post(
  '/',
  asyncHandler(async (req, res) => {
    const { title, isbn, publishedYear, price, authorId, categoryId } = req.body;
    if (!title || !isbn) {
      return res.status(400).json({ error: 'Fields "title" and "isbn" are required.' });
    }

    const parsedYear = parseOptionalInt(publishedYear);
    const parsedPrice = parseOptionalFloat(price);
    const parsedAuthorId = parseOptionalInt(authorId);
    const parsedCategoryId = parseOptionalInt(categoryId);

    if (Number.isNaN(parsedYear) || Number.isNaN(parsedPrice)) {
      return res.status(400).json({ error: '"publishedYear" must be an integer and "price" must be a number.' });
    }
    if (Number.isNaN(parsedAuthorId) || Number.isNaN(parsedCategoryId)) {
      return res.status(400).json({ error: '"authorId" and "categoryId" must be integers.' });
    }

    const book = await prisma.book.create({
      data: {
        title: String(title).trim(),
        isbn: String(isbn).trim(),
        publishedYear: parsedYear,
        price: parsedPrice,
        authorId: parsedAuthorId,
        categoryId: parsedCategoryId,
      },
      include: {
        author: true,
        category: true,
      },
    });

    res.status(201).json(book);
  })
);

// PUT /api/books/:id - Update an existing book
router.put(
  '/:id',
  asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: 'Invalid book ID.' });
    }

    const { title, isbn, publishedYear, price, authorId, categoryId } = req.body;
    if (
      title === undefined &&
      isbn === undefined &&
      publishedYear === undefined &&
      price === undefined &&
      authorId === undefined &&
      categoryId === undefined
    ) {
      return res.status(400).json({ error: 'Provide at least one field to update.' });
    }

    const data = {};
    if (title !== undefined) data.title = String(title).trim();
    if (isbn !== undefined) data.isbn = String(isbn).trim();

    if (publishedYear !== undefined) {
      const parsedYear = parseOptionalInt(publishedYear);
      if (Number.isNaN(parsedYear)) {
        return res.status(400).json({ error: '"publishedYear" must be an integer or null.' });
      }
      data.publishedYear = parsedYear;
    }

    if (price !== undefined) {
      const parsedPrice = parseOptionalFloat(price);
      if (Number.isNaN(parsedPrice)) {
        return res.status(400).json({ error: '"price" must be a number or null.' });
      }
      data.price = parsedPrice;
    }

    if (authorId !== undefined) {
      const parsedAuthorId = parseOptionalInt(authorId);
      if (Number.isNaN(parsedAuthorId)) {
        return res.status(400).json({ error: '"authorId" must be an integer or null.' });
      }
      data.authorId = parsedAuthorId;
    }

    if (categoryId !== undefined) {
      const parsedCategoryId = parseOptionalInt(categoryId);
      if (Number.isNaN(parsedCategoryId)) {
        return res.status(400).json({ error: '"categoryId" must be an integer or null.' });
      }
      data.categoryId = parsedCategoryId;
    }

    const book = await prisma.book.update({
      where: { id },
      data,
      include: {
        author: true,
        category: true,
      },
    });

    res.json(book);
  })
);

// DELETE /api/books/:id - Delete a book
router.delete(
  '/:id',
  asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: 'Invalid book ID.' });
    }

    await prisma.book.delete({ where: { id } });
    res.json({ message: 'Book deleted successfully.' });
  })
);

module.exports = router;
