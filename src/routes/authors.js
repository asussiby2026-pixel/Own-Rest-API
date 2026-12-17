const express = require('express');
const prisma = require('../prisma');
const { parseId, asyncHandler } = require('../utils/http');

const router = express.Router();

// GET /api/authors - List all authors
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const authors = await prisma.author.findMany({
      include: { books: true },
      orderBy: { id: 'asc' },
    });
    res.json(authors);
  })
);

// GET /api/authors/:id - Get a single author by ID
router.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: 'Invalid author ID.' });
    }

    const author = await prisma.author.findUnique({
      where: { id },
      include: { books: true },
    });

    if (!author) {
      return res.status(404).json({ error: 'Author not found.' });
    }

    res.json(author);
  })
);

// POST /api/authors - Create a new author
router.post(
  '/',
  asyncHandler(async (req, res) => {
    const { name, email, bio } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'Fields "name" and "email" are required.' });
    }

    const author = await prisma.author.create({
      data: {
        name: String(name).trim(),
        email: String(email).trim(),
        bio: bio !== undefined && bio !== null ? String(bio).trim() : null,
      },
    });

    res.status(201).json(author);
  })
);

// PUT /api/authors/:id - Update an existing author
router.put(
  '/:id',
  asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: 'Invalid author ID.' });
    }

    const { name, email, bio } = req.body;
    if (name === undefined && email === undefined && bio === undefined) {
      return res.status(400).json({ error: 'Provide at least one field to update (name, email, bio).' });
    }

    const data = {};
    if (name !== undefined) data.name = String(name).trim();
    if (email !== undefined) data.email = String(email).trim();
    if (bio !== undefined) data.bio = bio === null ? null : String(bio).trim();

    const author = await prisma.author.update({
      where: { id },
      data,
    });

    res.json(author);
  })
);

// DELETE /api/authors/:id - Delete an author
router.delete(
  '/:id',
  asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: 'Invalid author ID.' });
    }

    await prisma.author.delete({ where: { id } });
    res.json({ message: 'Author deleted successfully.' });
  })
);

module.exports = router;
