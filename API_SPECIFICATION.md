# API Specification

## Base URL

**Development**: `http://localhost:3000/api`
**Production**: `https://api.yourdomain.com/api`

## Response Format

All API responses follow a consistent JSON structure:

### Success Response
```json
{
  "success": true,
  "data": { /* response data */ }
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "message": "Error description",
    "code": "ERROR_CODE"
  }
}
```

## HTTP Status Codes

- `200 OK` - Successful GET, PUT, DELETE
- `201 Created` - Successful POST
- `400 Bad Request` - Invalid input
- `404 Not Found` - Resource not found
- `409 Conflict` - Resource conflict (duplicate)
- `422 Unprocessable Entity` - Validation error
- `500 Internal Server Error` - Server error

## API Endpoints

### 1. Get All Todos

Retrieve all todos with optional filtering.

**Endpoint**: `GET /api/todos`

**Query Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| date | String (YYYY-MM-DD) | No | Filter todos by specific date |
| startDate | String (YYYY-MM-DD) | No | Filter todos from this date |
| endDate | String (YYYY-MM-DD) | No | Filter todos until this date |
| status | String | No | Filter by status: `pending`, `in-progress`, `completed` |
| priority | String | No | Filter by priority: `low`, `medium`, `high` |
| limit | Integer | No | Limit number of results (default: 100) |
| offset | Integer | No | Offset for pagination (default: 0) |
| sort | String | No | Sort field: `date`, `priority`, `createdAt` (default: `date`) |
| order | String | No | Sort order: `ASC`, `DESC` (default: `ASC`) |

**Request Examples**:
```http
GET /api/todos
GET /api/todos?date=2025-10-05
GET /api/todos?startDate=2025-10-01&endDate=2025-10-31
GET /api/todos?status=pending&priority=high
GET /api/todos?limit=20&offset=0&sort=priority&order=DESC
```

**Success Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "todos": [
      {
        "id": "550e8400-e29b-41d4-a716-446655440000",
        "title": "Complete project documentation",
        "description": "Write comprehensive API documentation",
        "date": "2025-10-05",
        "priority": "high",
        "status": "in-progress",
        "createdAt": "2025-10-05T10:30:00.000Z",
        "updatedAt": "2025-10-05T10:30:00.000Z"
      }
    ],
    "pagination": {
      "total": 45,
      "limit": 100,
      "offset": 0,
      "hasMore": false
    }
  }
}
```

**Error Response** (400 Bad Request):
```json
{
  "success": false,
  "error": {
    "message": "Invalid date format. Use YYYY-MM-DD",
    "code": "INVALID_DATE_FORMAT"
  }
}
```

---

### 2. Get Todo by ID

Retrieve a specific todo by its ID.

**Endpoint**: `GET /api/todos/:id`

**URL Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | UUID | Yes | Todo unique identifier |

**Request Example**:
```http
GET /api/todos/550e8400-e29b-41d4-a716-446655440000
```

**Success Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Complete project documentation",
    "description": "Write comprehensive API documentation",
    "date": "2025-10-05",
    "priority": "high",
    "status": "in-progress",
    "createdAt": "2025-10-05T10:30:00.000Z",
    "updatedAt": "2025-10-05T10:30:00.000Z"
  }
}
```

**Error Response** (404 Not Found):
```json
{
  "success": false,
  "error": {
    "message": "Todo not found",
    "code": "TODO_NOT_FOUND"
  }
}
```

---

### 3. Create Todo

Create a new todo item.

**Endpoint**: `POST /api/todos`

**Request Headers**:
```
Content-Type: application/json
```

**Request Body**:
```json
{
  "title": "Complete project documentation",
  "description": "Write comprehensive API documentation",
  "date": "2025-10-05",
  "priority": "high",
  "status": "pending"
}
```

**Body Parameters**:
| Parameter | Type | Required | Description | Constraints |
|-----------|------|----------|-------------|-------------|
| title | String | Yes | Todo title | 1-200 characters |
| description | String | No | Todo description | Max 1000 characters |
| date | String (YYYY-MM-DD) | Yes | Todo date | Valid date format |
| priority | String | No | Priority level | `low`, `medium`, `high` (default: `medium`) |
| status | String | No | Todo status | `pending`, `in-progress`, `completed` (default: `pending`) |

**Success Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Complete project documentation",
    "description": "Write comprehensive API documentation",
    "date": "2025-10-05",
    "priority": "high",
    "status": "pending",
    "createdAt": "2025-10-05T10:30:00.000Z",
    "updatedAt": "2025-10-05T10:30:00.000Z"
  }
}
```

**Error Response** (400 Bad Request):
```json
{
  "success": false,
  "error": {
    "message": "Validation error: title is required",
    "code": "VALIDATION_ERROR",
    "details": [
      {
        "field": "title",
        "message": "Title is required"
      }
    ]
  }
}
```

**Error Response** (422 Unprocessable Entity):
```json
{
  "success": false,
  "error": {
    "message": "Invalid priority value. Must be: low, medium, or high",
    "code": "INVALID_ENUM_VALUE"
  }
}
```

---

### 4. Update Todo

Update an existing todo item (full or partial update).

**Endpoint**: `PUT /api/todos/:id`

**URL Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | UUID | Yes | Todo unique identifier |

**Request Headers**:
```
Content-Type: application/json
```

**Request Body** (all fields optional):
```json
{
  "title": "Updated project documentation",
  "description": "Updated description",
  "date": "2025-10-06",
  "priority": "medium",
  "status": "completed"
}
```

**Body Parameters**:
| Parameter | Type | Required | Description | Constraints |
|-----------|------|----------|-------------|-------------|
| title | String | No | Todo title | 1-200 characters |
| description | String | No | Todo description | Max 1000 characters |
| date | String (YYYY-MM-DD) | No | Todo date | Valid date format |
| priority | String | No | Priority level | `low`, `medium`, `high` |
| status | String | No | Todo status | `pending`, `in-progress`, `completed` |

**Success Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Updated project documentation",
    "description": "Updated description",
    "date": "2025-10-06",
    "priority": "medium",
    "status": "completed",
    "createdAt": "2025-10-05T10:30:00.000Z",
    "updatedAt": "2025-10-05T14:45:00.000Z"
  }
}
```

**Error Response** (404 Not Found):
```json
{
  "success": false,
  "error": {
    "message": "Todo not found",
    "code": "TODO_NOT_FOUND"
  }
}
```

**Error Response** (400 Bad Request):
```json
{
  "success": false,
  "error": {
    "message": "Validation error: title cannot be empty",
    "code": "VALIDATION_ERROR"
  }
}
```

---

### 5. Delete Todo

Delete a specific todo by its ID.

**Endpoint**: `DELETE /api/todos/:id`

**URL Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | UUID | Yes | Todo unique identifier |

**Request Example**:
```http
DELETE /api/todos/550e8400-e29b-41d4-a716-446655440000
```

**Success Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "message": "Todo deleted successfully",
    "id": "550e8400-e29b-41d4-a716-446655440000"
  }
}
```

**Error Response** (404 Not Found):
```json
{
  "success": false,
  "error": {
    "message": "Todo not found",
    "code": "TODO_NOT_FOUND"
  }
}
```

---

## Additional Endpoints (Future Features)

### 6. Bulk Operations

**Endpoint**: `POST /api/todos/bulk`

Create multiple todos at once.

**Request Body**:
```json
{
  "todos": [
    {
      "title": "Todo 1",
      "date": "2025-10-05",
      "priority": "high"
    },
    {
      "title": "Todo 2",
      "date": "2025-10-06",
      "priority": "low"
    }
  ]
}
```

---

### 7. Update Todo Status

**Endpoint**: `PATCH /api/todos/:id/status`

Quick status update endpoint.

**Request Body**:
```json
{
  "status": "completed"
}
```

---

### 8. Get Todos Statistics

**Endpoint**: `GET /api/todos/stats`

Get aggregate statistics about todos.

**Success Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "total": 150,
    "byStatus": {
      "pending": 45,
      "in-progress": 30,
      "completed": 75
    },
    "byPriority": {
      "low": 50,
      "medium": 60,
      "high": 40
    },
    "thisWeek": 12,
    "thisMonth": 48
  }
}
```

---

## Error Codes Reference

| Code | Description |
|------|-------------|
| `VALIDATION_ERROR` | Input validation failed |
| `TODO_NOT_FOUND` | Requested todo does not exist |
| `INVALID_DATE_FORMAT` | Date format is incorrect |
| `INVALID_ENUM_VALUE` | Enum field has invalid value |
| `DATABASE_ERROR` | Database operation failed |
| `INTERNAL_SERVER_ERROR` | Unexpected server error |
| `INVALID_UUID` | UUID format is invalid |

---

## Data Validation Rules

### Title
- Required field
- Type: String
- Min length: 1 character
- Max length: 200 characters
- Cannot be empty or only whitespace

### Description
- Optional field
- Type: String
- Max length: 1000 characters

### Date
- Required field
- Format: YYYY-MM-DD (ISO 8601 date only)
- Must be a valid date
- Example: `2025-10-05`

### Priority
- Optional field (default: `medium`)
- Type: Enum
- Allowed values: `low`, `medium`, `high`
- Case-sensitive

### Status
- Optional field (default: `pending`)
- Type: Enum
- Allowed values: `pending`, `in-progress`, `completed`
- Case-sensitive

---

## Sequelize Query Examples

### Controller Implementation Examples

```javascript
// Get all todos with filters
async getAll(req, res, next) {
  try {
    const { date, startDate, endDate, status, priority, limit = 100, offset = 0, sort = 'date', order = 'ASC' } = req.query;

    const where = {};

    // Date filtering
    if (date) {
      where.date = date;
    } else if (startDate && endDate) {
      where.date = {
        [Op.between]: [startDate, endDate]
      };
    } else if (startDate) {
      where.date = {
        [Op.gte]: startDate
      };
    } else if (endDate) {
      where.date = {
        [Op.lte]: endDate
      };
    }

    // Status filtering
    if (status) {
      where.status = status;
    }

    // Priority filtering
    if (priority) {
      where.priority = priority;
    }

    const { count, rows } = await Todo.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [[sort, order]]
    });

    res.json({
      success: true,
      data: {
        todos: rows,
        pagination: {
          total: count,
          limit: parseInt(limit),
          offset: parseInt(offset),
          hasMore: count > (parseInt(offset) + parseInt(limit))
        }
      }
    });
  } catch (error) {
    next(error);
  }
}

// Get todo by ID
async getById(req, res, next) {
  try {
    const todo = await Todo.findByPk(req.params.id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Todo not found',
          code: 'TODO_NOT_FOUND'
        }
      });
    }

    res.json({
      success: true,
      data: todo
    });
  } catch (error) {
    next(error);
  }
}

// Create todo
async create(req, res, next) {
  try {
    const todo = await Todo.create(req.body);

    res.status(201).json({
      success: true,
      data: todo
    });
  } catch (error) {
    next(error);
  }
}

// Update todo
async update(req, res, next) {
  try {
    const todo = await Todo.findByPk(req.params.id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Todo not found',
          code: 'TODO_NOT_FOUND'
        }
      });
    }

    await todo.update(req.body);

    res.json({
      success: true,
      data: todo
    });
  } catch (error) {
    next(error);
  }
}

// Delete todo
async delete(req, res, next) {
  try {
    const todo = await Todo.findByPk(req.params.id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Todo not found',
          code: 'TODO_NOT_FOUND'
        }
      });
    }

    await todo.destroy();

    res.json({
      success: true,
      data: {
        message: 'Todo deleted successfully',
        id: req.params.id
      }
    });
  } catch (error) {
    next(error);
  }
}
```

---

## Request Validation Schema

Using `express-validator` for input validation:

```javascript
// validators/todoValidator.js
const { body, param, query } = require('express-validator');

const createTodoValidation = [
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isLength({ min: 1, max: 200 }).withMessage('Title must be between 1 and 200 characters'),

  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 }).withMessage('Description must not exceed 1000 characters'),

  body('date')
    .notEmpty().withMessage('Date is required')
    .isISO8601().withMessage('Date must be in YYYY-MM-DD format')
    .toDate(),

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
    .isLength({ max: 1000 }).withMessage('Description must not exceed 1000 characters'),

  body('date')
    .optional()
    .isISO8601().withMessage('Date must be in YYYY-MM-DD format')
    .toDate(),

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
    .isISO8601().withMessage('Date must be in YYYY-MM-DD format'),

  query('startDate')
    .optional()
    .isISO8601().withMessage('Start date must be in YYYY-MM-DD format'),

  query('endDate')
    .optional()
    .isISO8601().withMessage('End date must be in YYYY-MM-DD format'),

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
    .isIn(['date', 'priority', 'createdAt', 'updatedAt']).withMessage('Invalid sort field'),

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
```

---

## Rate Limiting

To prevent API abuse:

```javascript
const rateLimit = require('express-rate-limit');

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: {
    success: false,
    error: {
      message: 'Too many requests, please try again later',
      code: 'RATE_LIMIT_EXCEEDED'
    }
  }
});

app.use('/api/', apiLimiter);
```

---

## CORS Configuration

```javascript
const cors = require('cors');

const corsOptions = {
  origin: process.env.ALLOWED_ORIGINS?.split(',') || 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  maxAge: 86400 // 24 hours
};

app.use(cors(corsOptions));
```
