const { body, param, query } = require('express-validator');

const createTodoValidation = [
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isLength({ min: 1, max: 200 }).withMessage('Title must be between 1 and 200 characters'),

  body('description')
    .optional()
    .trim()
    .isLength({ max: 5000 }).withMessage('Description must not exceed 5000 characters'),

  body('datetime')
    .optional()
    .isISO8601().withMessage('Datetime must be in ISO 8601 format'),

  body('date')
    .if(body('datetime').not().exists())
    .notEmpty().withMessage('Date is required if datetime is not provided')
    .matches(/^\d{4}-\d{2}-\d{2}$/).withMessage('Date must be in YYYY-MM-DD format'),

  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high']).withMessage('Priority must be low, medium, or high'),

  body('status')
    .optional()
    .isIn(['pending', 'in-progress', 'completed']).withMessage('Status must be pending, in-progress, or completed')
];

const updateTodoValidation = [
  param('id')
    .isUUID().withMessage('Invalid todo ID format'),

  body('title')
    .optional()
    .trim()
    .notEmpty().withMessage('Title cannot be empty')
    .isLength({ min: 1, max: 200 }).withMessage('Title must be between 1 and 200 characters'),

  body('description')
    .optional()
    .trim()
    .isLength({ max: 5000 }).withMessage('Description must not exceed 5000 characters'),

  body('datetime')
    .optional()
    .isISO8601().withMessage('Datetime must be in ISO 8601 format'),

  body('date')
    .optional()
    .matches(/^\d{4}-\d{2}-\d{2}$/).withMessage('Date must be in YYYY-MM-DD format'),

  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high']).withMessage('Priority must be low, medium, or high'),

  body('status')
    .optional()
    .isIn(['pending', 'in-progress', 'completed']).withMessage('Status must be pending, in-progress, or completed')
];

const idParamValidation = [
  param('id')
    .isUUID().withMessage('Invalid todo ID format')
];

const queryParamsValidation = [
  query('date')
    .optional()
    .matches(/^\d{4}-\d{2}-\d{2}$/).withMessage('Date must be in YYYY-MM-DD format'),

  query('startDate')
    .optional()
    .matches(/^\d{4}-\d{2}-\d{2}$/).withMessage('Start date must be in YYYY-MM-DD format'),

  query('endDate')
    .optional()
    .matches(/^\d{4}-\d{2}-\d{2}$/).withMessage('End date must be in YYYY-MM-DD format'),

  query('status')
    .optional()
    .isIn(['pending', 'in-progress', 'completed']).withMessage('Invalid status value'),

  query('priority')
    .optional()
    .isIn(['low', 'medium', 'high']).withMessage('Invalid priority value'),

  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),

  query('offset')
    .optional()
    .isInt({ min: 0 }).withMessage('Offset must be a positive integer'),

  query('sort')
    .optional()
    .isIn(['date', 'priority', 'createdAt', 'updatedAt', 'title']).withMessage('Invalid sort field'),

  query('order')
    .optional()
    .isIn(['ASC', 'DESC']).withMessage('Order must be ASC or DESC')
];

module.exports = {
  createTodoValidation,
  updateTodoValidation,
  idParamValidation,
  queryParamsValidation
};
