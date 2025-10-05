const express = require('express');
const router = express.Router();
const todoController = require('../controllers/todoController');
const validateRequest = require('../middleware/validateRequest');
const {
  createTodoValidation,
  updateTodoValidation,
  idParamValidation,
  queryParamsValidation
} = require('../validators/todoValidator');

/**
 * @swagger
 * /api/todos:
 *   get:
 *     summary: Get all todos
 *     description: Retrieve todos with optional filtering, sorting, and pagination
 *     tags: [Todos]
 *     parameters:
 *       - $ref: '#/components/parameters/dateFilter'
 *       - $ref: '#/components/parameters/startDateFilter'
 *       - $ref: '#/components/parameters/endDateFilter'
 *       - $ref: '#/components/parameters/statusFilter'
 *       - $ref: '#/components/parameters/priorityFilter'
 *       - $ref: '#/components/parameters/limitParam'
 *       - $ref: '#/components/parameters/offsetParam'
 *       - $ref: '#/components/parameters/sortParam'
 *       - $ref: '#/components/parameters/orderParam'
 *     responses:
 *       200:
 *         description: List of todos
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TodoList'
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */
router.get(
  '/',
  queryParamsValidation,
  validateRequest,
  todoController.getAll
);

/**
 * @swagger
 * /api/todos/stats:
 *   get:
 *     summary: Get todo statistics
 *     description: Retrieve aggregate statistics about all todos
 *     tags: [Todos]
 *     responses:
 *       200:
 *         description: Todo statistics
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Statistics'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */
router.get(
  '/stats',
  todoController.getStats
);

/**
 * @swagger
 * /api/todos/{id}:
 *   get:
 *     summary: Get todo by ID
 *     description: Retrieve a specific todo by its unique identifier
 *     tags: [Todos]
 *     parameters:
 *       - $ref: '#/components/parameters/todoId'
 *     responses:
 *       200:
 *         description: Todo details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Todo'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */
router.get(
  '/:id',
  idParamValidation,
  validateRequest,
  todoController.getById
);

/**
 * @swagger
 * /api/todos:
 *   post:
 *     summary: Create a new todo
 *     description: Create a new todo item with title, description, date, priority, and status
 *     tags: [Todos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TodoInput'
 *           examples:
 *             basic:
 *               summary: Basic todo
 *               value:
 *                 title: Complete project documentation
 *                 date: "2025-10-10"
 *                 priority: high
 *             withDateTime:
 *               summary: Todo with datetime
 *               value:
 *                 title: Team meeting
 *                 description: "<p>Discuss project updates</p>"
 *                 datetime: "2025-10-10T14:00:00.000Z"
 *                 priority: medium
 *                 status: pending
 *     responses:
 *       201:
 *         description: Todo created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Todo'
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */
router.post(
  '/',
  createTodoValidation,
  validateRequest,
  todoController.create
);

/**
 * @swagger
 * /api/todos/{id}:
 *   put:
 *     summary: Update a todo
 *     description: Update an existing todo (full or partial update)
 *     tags: [Todos]
 *     parameters:
 *       - $ref: '#/components/parameters/todoId'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TodoUpdate'
 *           examples:
 *             updateStatus:
 *               summary: Update status only
 *               value:
 *                 status: completed
 *             fullUpdate:
 *               summary: Full update
 *               value:
 *                 title: Updated title
 *                 description: "<p>Updated description</p>"
 *                 date: "2025-10-15"
 *                 priority: low
 *                 status: in-progress
 *     responses:
 *       200:
 *         description: Todo updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Todo'
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */
router.put(
  '/:id',
  updateTodoValidation,
  validateRequest,
  todoController.update
);

/**
 * @swagger
 * /api/todos/{id}:
 *   delete:
 *     summary: Delete a todo
 *     description: Delete a specific todo by its ID
 *     tags: [Todos]
 *     parameters:
 *       - $ref: '#/components/parameters/todoId'
 *     responses:
 *       200:
 *         description: Todo deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     message:
 *                       type: string
 *                       example: Todo deleted successfully
 *                     id:
 *                       type: string
 *                       format: uuid
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */
router.delete(
  '/:id',
  idParamValidation,
  validateRequest,
  todoController.delete
);

module.exports = router;
