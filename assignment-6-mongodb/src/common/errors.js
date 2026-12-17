class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function handleError(error, req, res, next) {
  if (res.headersSent) return next(error);
  if (error instanceof HttpError) return res.status(error.status).json({ message: error.message });
  if (error.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid JSON' });
  if (error.type === 'entity.too.large') return res.status(413).json({ message: 'Request body too large' });
  if (error.code === 48) return res.status(409).json({ message: 'Collection already exists' });
  if (error.code === 121) return res.status(400).json({ message: 'Document validation failed: title must be a non-empty string' });
  if (error.code === 11000) return res.status(409).json({ message: 'Document already exists' });
  console.error(error);
  return res.status(500).json({ message: 'Unexpected server error' });
}

module.exports = { HttpError, handleError };
