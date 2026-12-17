const express = require('express');
const prisma = require('../prisma');
const { parseId, asyncHandler } = require('../utils/http');

const router = express.Router();

// GET /api/categories - List all categories
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const categories = await prisma.category.findMany({
      include: { books: true },
      orderBy: { id: 'asc' },
    });
    res.json(categories);
  })
);

// GET /api/categories/:id - Get a single category by ID
router.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: 'Invalid category ID.' });
    }

    const category = await prisma.category.findUnique({
      where: { id },
      include: { books: true },
    });

    if (!category) {
      return res.status(404).json({ error: 'Category not found.' });
    }

    res.json(category);
  })
);

// POST /api/categories - Create a new category
router.post(
  '/',
  asyncHandler(async (req, res) => {
    const { name, description } = req.body;
    if (!name) {
      return res.status(400).json({ error: 'Field "name" is required.' });
    }

    const category = await prisma.category.create({
      data: {
        name: String(name).trim(),
        description: description !== undefined && description !== null ? String(description).trim() : null,
      },
    });

    res.status(201).json(category);
  })
);

// PUT /api/categories/:id - Update an existing category
router.put(
  '/:id',
  asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: 'Invalid category ID.' });
    }

    const { name, description } = req.body;
    if (name === undefined && description === undefined) {
      return res.status(400).json({ error: 'Provide at least one field to update (name, description).' });
    }

    const data = {};
    if (name !== undefined) data.name = String(name).trim();
    if (description !== undefined) {
      data.description = description === null ? null : String(description).trim();
    }

    const category = await prisma.category.update({
      where: { id },
      data,
    });

    res.json(category);
  })
);

// DELETE /api/categories/:id - Delete a category
router.delete(
  '/:id',
  asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: 'Invalid category ID.' });
    }

    await prisma.category.delete({ where: { id } });
    res.json({ message: 'Category deleted successfully.' });
  })
);

module.exports = router;
