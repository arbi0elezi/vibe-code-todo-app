class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;
  error.statusCode = err.statusCode || 500;

  if (err.name === 'SequelizeValidationError') {
    error.statusCode = 400;
    error.message = err.errors.map(e => e.message).join(', ');
    error.code = 'VALIDATION_ERROR';
    error.details = err.errors.map(e => ({
      field: e.path,
      message: e.message
    }));
  }

  if (err.name === 'SequelizeUniqueConstraintError') {
    error.statusCode = 409;
    error.message = 'Resource already exists';
    error.code = 'DUPLICATE_ENTRY';
  }

  if (err.name === 'SequelizeDatabaseError') {
    error.statusCode = 500;
    error.message = 'Database error occurred';
    error.code = 'DATABASE_ERROR';
  }

  if (err.name === 'SequelizeForeignKeyConstraintError') {
    error.statusCode = 400;
    error.message = 'Invalid reference to related resource';
    error.code = 'FOREIGN_KEY_ERROR';
  }

  if (process.env.NODE_ENV === 'development') {
    res.status(error.statusCode).json({
      success: false,
      error: {
        message: error.message,
        code: error.code || 'INTERNAL_SERVER_ERROR',
        details: error.details,
        stack: err.stack
      }
    });
  } else {
    res.status(error.statusCode).json({
      success: false,
      error: {
        message: error.message,
        code: error.code || 'INTERNAL_SERVER_ERROR'
      }
    });
  }
};

const notFoundHandler = (req, res, next) => {
  res.status(404).json({
    success: false,
    error: {
      message: `Route ${req.originalUrl} not found`,
      code: 'ROUTE_NOT_FOUND'
    }
  });
};

module.exports = {
  AppError,
  errorHandler,
  notFoundHandler
};
