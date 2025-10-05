# Technical Architecture

## System Overview

The Calendaric Todo Application follows a **client-server architecture** with clear separation between frontend and backend layers. The system implements a **three-tier architecture** pattern:

1. **Presentation Tier** - React frontend
2. **Application Tier** - Node.js/Express backend
3. **Data Tier** - PostgreSQL database

## Architecture Diagram

```
┌─────────────────────────────────────────────────┐
│                   CLIENT                        │
│  ┌───────────────────────────────────────────┐ │
│  │         React Components Layer            │ │
│  │  ┌─────────┐ ┌─────────┐ ┌─────────────┐ │ │
│  │  │Calendar │ │TodoList │ │ TodoForm    │ │ │
│  │  └─────────┘ └─────────┘ └─────────────┘ │ │
│  └───────────────────────────────────────────┘ │
│  ┌───────────────────────────────────────────┐ │
│  │         Custom Hooks Layer                │ │
│  │  useTodos, useCalendar, useDateFilter     │ │
│  └───────────────────────────────────────────┘ │
│  ┌───────────────────────────────────────────┐ │
│  │         Services Layer                    │ │
│  │         Axios API Client                  │ │
│  └───────────────────────────────────────────┘ │
└─────────────────────────────────────────────────┘
                        │
                   HTTP/REST
                        │
┌─────────────────────────────────────────────────┐
│                   SERVER                        │
│  ┌───────────────────────────────────────────┐ │
│  │         Routes Layer                      │ │
│  │         /api/todos/*                      │ │
│  └───────────────────────────────────────────┘ │
│  ┌───────────────────────────────────────────┐ │
│  │         Controllers Layer                 │ │
│  │         Business Logic Handlers           │ │
│  └───────────────────────────────────────────┘ │
│  ┌───────────────────────────────────────────┐ │
│  │         Services Layer                    │ │
│  │         Business Logic Operations         │ │
│  └───────────────────────────────────────────┘ │
│  ┌───────────────────────────────────────────┐ │
│  │         Models Layer (Sequelize)          │ │
│  │         Data Schema & Validation          │ │
│  └───────────────────────────────────────────┘ │
└─────────────────────────────────────────────────┘
                        │
                   Sequelize ORM
                        │
┌─────────────────────────────────────────────────┐
│         DATABASE LAYER (PostgreSQL)             │
│              Docker Container                   │
└─────────────────────────────────────────────────┘
```

## Frontend Architecture

### Component Hierarchy

```
App
├── Layout
│   ├── Header
│   └── Main
│       ├── CalendarView
│       │   ├── CalendarHeader (navigation)
│       │   ├── CalendarGrid
│       │   │   └── CalendarDay (multiple)
│       │   └── DayDetailModal
│       │       └── TodoList
│       │           └── TodoItem (multiple)
│       └── TodoSection
│           ├── TodoForm
│           └── TodoList
│               └── TodoItem (multiple)
```

### Component Responsibilities

#### Presentational Components (Stateless)
- **CalendarDay**: Renders a single calendar cell with date and todo count
- **TodoItem**: Displays a single todo with actions
- **Header**: Navigation and app title
- **LoadingSpinner**: Loading state indicator
- **ErrorMessage**: Error display component

#### Container Components (Stateful)
- **CalendarView**: Manages calendar state and date navigation
- **TodoForm**: Handles todo creation/editing form logic
- **TodoList**: Manages todo list display and filtering
- **App**: Root component, global state management

### Custom Hooks Strategy

```javascript
// Data fetching and mutation
useTodos(date)                    // Fetch todos for a specific date/range
useCreateTodo()                   // Create todo mutation
useUpdateTodo()                   // Update todo mutation
useDeleteTodo()                   // Delete todo mutation

// UI state management
useCalendar(initialDate)          // Calendar navigation and date state
useDateFilter()                   // Date range filtering
useModal()                        // Modal open/close state
useForm(initialValues)            // Form state and validation

// Utility hooks
useDateFormatter()                // Date formatting utilities
useDebounce(value, delay)         // Input debouncing
```

### State Management Strategy

**Local State** (useState)
- Component-specific UI state
- Form inputs
- Modal visibility

**Derived State** (useMemo)
- Filtered/sorted todo lists
- Calendar grid computation
- Date calculations

**Server State** (Custom hooks wrapping Axios)
- Todo data from API
- CRUD operation states
- Loading and error states

**Context (if needed)**
- Theme preferences
- Global filters
- User preferences

### Data Flow Pattern

```
User Action → Component → Custom Hook → API Service → Backend
                ↑                                         ↓
                └─────────── State Update ←───────────────┘
```

## Backend Architecture

### Layered Architecture Pattern

#### 1. Routes Layer (`routes/`)
- Define API endpoints
- Apply middleware
- Route to appropriate controllers
- Handle route-level validation

```javascript
// Example: routes/todos.js
router.post('/', validate(todoSchema), todoController.create);
router.get('/', todoController.getAll);
router.get('/:id', todoController.getById);
router.put('/:id', validate(todoSchema), todoController.update);
router.delete('/:id', todoController.delete);
```

#### 2. Controllers Layer (`controllers/`)
- Handle HTTP request/response
- Input validation
- Call service layer
- Format responses
- Error handling

```javascript
// Example: controllers/todoController.js
async create(req, res, next) {
  try {
    const todo = await todoService.createTodo(req.body);
    res.status(201).json({ success: true, data: todo });
  } catch (error) {
    next(error);
  }
}
```

#### 3. Services Layer (`services/`)
- Business logic implementation
- Data transformation
- Complex operations
- Reusable logic across controllers

```javascript
// Example: services/todoService.js
async createTodo(todoData) {
  const todo = await Todo.create(todoData);
  return todo;
}

async getTodosByDateRange(startDate, endDate) {
  const todos = await Todo.findAll({
    where: {
      date: {
        [Op.between]: [startDate, endDate]
      }
    },
    order: [['date', 'ASC'], ['priority', 'DESC']]
  });
  return todos;
}
```

#### 4. Models Layer (`models/`) - Sequelize ORM
- Database schema definition
- Data validation rules
- Associations
- Instance methods
- Hooks

```javascript
// Example: models/Todo.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Todo = sequelize.define('Todo', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [1, 200]
      }
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
      validate: {
        len: [0, 1000]
      }
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      validate: {
        isDate: true
      }
    },
    priority: {
      type: DataTypes.ENUM('low', 'medium', 'high'),
      defaultValue: 'medium',
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM('pending', 'in-progress', 'completed'),
      defaultValue: 'pending',
      allowNull: false
    }
  }, {
    timestamps: true,
    tableName: 'todos',
    indexes: [
      {
        fields: ['date']
      },
      {
        fields: ['status']
      }
    ]
  });

  return Todo;
};
```

### Middleware Stack

```javascript
app.use(cors());                           // CORS handling
app.use(express.json());                   // JSON parsing
app.use(express.urlencoded());             // URL-encoded data
app.use(morgan('dev'));                    // Logging
app.use('/api/todos', todoRoutes);         // Routes
app.use(errorHandler);                     // Error handling
app.use(notFoundHandler);                  // 404 handling
```

## Database Architecture

### PostgreSQL with Sequelize ORM

**Why PostgreSQL?**
- ✅ ACID compliance
- ✅ Strong data integrity
- ✅ Advanced querying capabilities
- ✅ JSON support for future flexibility
- ✅ Excellent performance for read/write operations
- ✅ Mature ecosystem and tooling

**Why Sequelize?**
- ✅ Promise-based ORM
- ✅ Strong TypeScript support
- ✅ Migration system
- ✅ Model validation
- ✅ Transaction support
- ✅ Connection pooling

### Database Schema

```sql
CREATE TABLE todos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(200) NOT NULL,
  description TEXT,
  date DATE NOT NULL,
  priority VARCHAR(10) CHECK (priority IN ('low', 'medium', 'high')) DEFAULT 'medium',
  status VARCHAR(20) CHECK (status IN ('pending', 'in-progress', 'completed')) DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_todos_date ON todos(date);
CREATE INDEX idx_todos_status ON todos(status);
CREATE INDEX idx_todos_date_status ON todos(date, status);
```

### Sequelize Configuration

```javascript
// config/database.js
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 5432,
    dialect: 'postgres',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    },
    define: {
      underscored: true,
      timestamps: true
    }
  }
);

module.exports = sequelize;
```

### Docker Compose Configuration

```yaml
# docker-compose.yml
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    container_name: todo-app-db
    environment:
      POSTGRES_DB: ${DB_NAME:-todo_app}
      POSTGRES_USER: ${DB_USER:-postgres}
      POSTGRES_PASSWORD: ${DB_PASSWORD:-postgres}
    ports:
      - "${DB_PORT:-5432}:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./server/database/init.sql:/docker-entrypoint-initdb.d/init.sql
    networks:
      - todo-app-network
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${DB_USER:-postgres}"]
      interval: 10s
      timeout: 5s
      retries: 5

  backend:
    build:
      context: ./server
      dockerfile: Dockerfile
    container_name: todo-app-backend
    environment:
      NODE_ENV: ${NODE_ENV:-development}
      PORT: ${PORT:-3000}
      DB_HOST: postgres
      DB_PORT: 5432
      DB_NAME: ${DB_NAME:-todo_app}
      DB_USER: ${DB_USER:-postgres}
      DB_PASSWORD: ${DB_PASSWORD:-postgres}
    ports:
      - "${PORT:-3000}:3000"
    depends_on:
      postgres:
        condition: service_healthy
    networks:
      - todo-app-network
    volumes:
      - ./server:/app
      - /app/node_modules
    command: npm run dev

  frontend:
    build:
      context: ./client
      dockerfile: Dockerfile
    container_name: todo-app-frontend
    environment:
      VITE_API_URL: http://localhost:3000/api
    ports:
      - "5173:5173"
    depends_on:
      - backend
    networks:
      - todo-app-network
    volumes:
      - ./client:/app
      - /app/node_modules
    command: npm run dev

volumes:
  postgres_data:

networks:
  todo-app-network:
    driver: bridge
```

## Data Model

### Todo Entity (Sequelize Model)

```javascript
{
  id: UUID,                // Primary key, auto-generated
  title: String(200),      // Required, max 200 chars
  description: Text,       // Optional, max 1000 chars
  date: Date,              // Required, YYYY-MM-DD format
  priority: Enum,          // 'low' | 'medium' | 'high'
  status: Enum,            // 'pending' | 'in-progress' | 'completed'
  createdAt: Timestamp,    // Auto-generated by Sequelize
  updatedAt: Timestamp     // Auto-generated by Sequelize
}
```

### Sequelize Migrations

```javascript
// migrations/YYYYMMDDHHMMSS-create-todos-table.js
'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('todos', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      title: {
        type: Sequelize.STRING(200),
        allowNull: false
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      date: {
        type: Sequelize.DATEONLY,
        allowNull: false
      },
      priority: {
        type: Sequelize.ENUM('low', 'medium', 'high'),
        defaultValue: 'medium',
        allowNull: false
      },
      status: {
        type: Sequelize.ENUM('pending', 'in-progress', 'completed'),
        defaultValue: 'pending',
        allowNull: false
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false
      }
    });

    await queryInterface.addIndex('todos', ['date']);
    await queryInterface.addIndex('todos', ['status']);
    await queryInterface.addIndex('todos', ['date', 'status']);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('todos');
  }
};
```

### Sequelize Seeders (Development Data)

```javascript
// seeders/YYYYMMDDHHMMSS-demo-todos.js
'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('todos', [
      {
        id: Sequelize.literal('gen_random_uuid()'),
        title: 'Complete project documentation',
        description: 'Write comprehensive documentation for the todo app',
        date: new Date(),
        priority: 'high',
        status: 'in-progress',
        created_at: new Date(),
        updated_at: new Date()
      },
      // More seed data...
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('todos', null, {});
  }
};
```

## API Communication

### Axios Service Configuration

```javascript
// services/api.js
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor
api.interceptors.request.use(
  config => {
    // Add auth token if available
    // Add request logging
    return config;
  },
  error => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  response => response.data,
  error => {
    // Handle errors globally
    // Transform error format
    return Promise.reject(error);
  }
);
```

### API Service Pattern

```javascript
// services/todoService.js
export const todoService = {
  getAll: (params) => api.get('/todos', { params }),
  getById: (id) => api.get(`/todos/${id}`),
  create: (data) => api.post('/todos', data),
  update: (id, data) => api.put(`/todos/${id}`, data),
  delete: (id) => api.delete(`/todos/${id}`)
};
```

## Error Handling Strategy

### Frontend Error Handling

```javascript
// Custom error hook
function useApiError() {
  const [error, setError] = useState(null);

  const handleError = (err) => {
    if (err.response) {
      // Server responded with error
      setError(err.response.data.message);
    } else if (err.request) {
      // No response received
      setError('Network error. Please check your connection.');
    } else {
      // Request setup error
      setError('An unexpected error occurred.');
    }
  };

  return { error, handleError, clearError: () => setError(null) };
}
```

### Backend Error Handling

```javascript
// middleware/errorHandler.js
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
  }
}

const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  // Sequelize validation errors
  if (err.name === 'SequelizeValidationError') {
    err.statusCode = 400;
    err.message = err.errors.map(e => e.message).join(', ');
  }

  // Sequelize unique constraint errors
  if (err.name === 'SequelizeUniqueConstraintError') {
    err.statusCode = 409;
    err.message = 'Resource already exists';
  }

  if (process.env.NODE_ENV === 'development') {
    res.status(err.statusCode).json({
      status: err.status,
      error: err,
      message: err.message,
      stack: err.stack
    });
  } else {
    res.status(err.statusCode).json({
      status: err.status,
      message: err.message
    });
  }
};
```

## Performance Optimization

### Frontend Optimizations
- **Code Splitting**: Lazy load calendar view
- **Memoization**: useMemo for expensive calculations
- **Debouncing**: Search and filter inputs
- **Virtual Scrolling**: Large todo lists (if needed)
- **Optimistic Updates**: Immediate UI feedback

### Backend Optimizations
- **Database Indexing**: Index on date and status fields
- **Query Optimization**: Sequelize query optimization
- **Connection Pooling**: Sequelize built-in pooling
- **Pagination**: Limit/offset for large result sets
- **Eager/Lazy Loading**: Optimize associations

### PostgreSQL Performance
- **Indexes**: Strategic indexing on frequently queried columns
- **Prepared Statements**: Sequelize uses them by default
- **Query Analysis**: EXPLAIN ANALYZE for slow queries
- **Connection Pooling**: Configured in Sequelize

## Security Considerations

### Frontend
- Input sanitization
- XSS prevention
- HTTPS only in production
- Environment variable protection

### Backend
- Input validation (express-validator)
- SQL injection prevention (Sequelize parameterized queries)
- Rate limiting (express-rate-limit)
- CORS configuration
- Helmet.js for security headers
- Request size limits

### Database
- Strong password policy
- Limited user privileges
- Network isolation (Docker network)
- Regular backups
- SSL/TLS connections in production

## Development Workflow

1. **Docker Compose for Local Development**
   ```bash
   docker-compose up -d          # Start all services
   docker-compose down           # Stop all services
   docker-compose logs -f        # View logs
   ```

2. **Database Management**
   ```bash
   npx sequelize-cli db:migrate              # Run migrations
   npx sequelize-cli db:migrate:undo         # Rollback migration
   npx sequelize-cli db:seed:all             # Run seeders
   npx sequelize-cli migration:generate      # Create migration
   ```

3. **Environment Management**
   ```
   .env.development
   .env.production
   .env.test
   ```

## Deployment Architecture

### Development
- Frontend: Vite dev server (port 5173)
- Backend: Node server (port 3000)
- Database: PostgreSQL in Docker

### Production
- Frontend: Static files on Vercel/Netlify
- Backend: Node server on Railway/Render/AWS
- Database: Managed PostgreSQL (AWS RDS/Railway/Supabase)

## Testing Strategy

### Frontend Testing
- **Unit Tests**: Components, hooks, utilities (Vitest)
- **Integration Tests**: User workflows (React Testing Library)

### Backend Testing
- **Unit Tests**: Services, utilities (Jest)
- **Integration Tests**: API endpoints (Supertest)
- **Database Tests**: Test database with Sequelize

### Database Testing
```javascript
// Use separate test database
beforeAll(async () => {
  await sequelize.sync({ force: true });
});

afterAll(async () => {
  await sequelize.close();
});
```
