const errorHandler = (err, req, res, next) => {
  console.error('Error Details:', err);

  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message || 'Internal Server Error';

  // Prisma Unique Constraint Violation (e.g. Email exists)
  if (err.code === 'P2002') {
    statusCode = 400;
    const fields = err.meta ? err.meta.target : [];
    message = `Duplicate field value entered for: ${fields.join(', ')}`;
  }

  // Prisma Record Not Found
  if (err.code === 'P2025') {
    statusCode = 404;
    message = err.meta?.cause || 'Record not found';
  }

  res.status(statusCode).json({
    message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};

module.exports = { errorHandler };
