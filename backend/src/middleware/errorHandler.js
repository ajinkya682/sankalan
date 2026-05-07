export function notFoundHandler(_req, res) {
  res.status(404).json({ message: 'Route not found' });
}

export function errorHandler(err, _req, res, _next) {
  if (err?.name === 'ZodError') {
    return res.status(400).json({
      message: 'Validation failed',
      errors: err.errors.map((issue) => ({
        path: issue.path.join('.'),
        message: issue.message
      }))
    });
  }

  if (err?.code === 11000) {
    return res.status(409).json({ message: 'Duplicate entry detected' });
  }

  return res.status(err.status || 500).json({
    message: err.message || 'Something went wrong'
  });
}
