/**
 * Parse a route parameter into a positive integer ID.
 * Returns null if the value is not a valid positive integer.
 */
function parseId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }
  return id;
}

/**
 * Wrap an async Express route handler so rejected promises forward to error middleware.
 */
function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

/**
 * Translate known Prisma errors into appropriate HTTP status codes and JSON messages.
 */
function handleError(err, res) {
  if (err && err.code === 'P2002') {
    const target = Array.isArray(err.meta?.target) ? err.meta.target.join(', ') : 'field';
    return res.status(409).json({
      error: `A record with that ${target} already exists.`,
    });
  }

  if (err && err.code === 'P2003') {
    return res.status(400).json({
      error: 'Referenced record does not exist (invalid foreign key).',
    });
  }

  if (err && err.code === 'P2025') {
    return res.status(404).json({
      error: 'Record not found.',
    });
  }

  console.error(err);
  return res.status(500).json({
    error: 'Internal server error.',
  });
}

module.exports = {
  parseId,
  asyncHandler,
  handleError,
};
