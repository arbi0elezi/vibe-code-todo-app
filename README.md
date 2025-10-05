# Calendaric Todo Application

A full-stack calendar-based todo application with React frontend and Node.js/Express backend, using PostgreSQL database.

## Project Structure

```
add-todo-app/
├── client/                 # React + Vite frontend
├── server/                 # Node.js + Express backend
├── docker-compose.yml      # PostgreSQL database configuration
├── API_SPECIFICATION.md    # API documentation
├── ARCHITECTURE.md         # Technical architecture
├── PROJECT_OVERVIEW.md     # Project overview
├── SETUP.md               # Setup instructions
└── README.md              # This file
```

## Tech Stack

### Frontend
- **React 19** - UI framework
- **Vite** - Build tool
- **Axios** - HTTP client
- **date-fns** - Date manipulation
- **TipTap** - Rich text editor

### Backend
- **Node.js** - Runtime environment
- **Express 5** - Web framework
- **Sequelize** - ORM
- **PostgreSQL** - Database
- **Swagger/OpenAPI** - API documentation
- **express-validator** - Input validation
- **helmet** - Security middleware
- **cors** - CORS handling
- **morgan** - HTTP logging

## Quick Start

### Prerequisites

- Node.js 18+
- Docker & Docker Compose
- npm or yarn

### 1. Clone and Install

```bash
cd add-todo-app

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Setup Database

Start PostgreSQL with Docker:

```bash
# From project root
docker-compose up -d postgres
```

Wait for database to be ready, then run migrations and seeders:

```bash
cd server
npm run db:migrate
npm run db:seed
```

### 3. Start Development Servers

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

Backend runs at: `http://localhost:3000`

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

Frontend runs at: `http://localhost:5173`

## 📚 API Documentation

**Interactive Swagger UI**: http://localhost:3000/api-docs

The API includes comprehensive interactive documentation with:
- All endpoints documented
- Try-it-out functionality
- Request/response schemas
- Example requests
- No Postman needed!

See [SWAGGER_ADDED.md](./SWAGGER_ADDED.md) for details.

## Environment Variables

### Server (.env)

```env
NODE_ENV=development
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=todo_app
DB_USER=postgres
DB_PASSWORD=postgres

ALLOWED_ORIGINS=http://localhost:5173
```

### Client (.env)

```env
VITE_API_URL=http://localhost:3000/api
VITE_USE_MOCK_API=false
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos with filtering |
| GET | `/api/todos/:id` | Get todo by ID |
| POST | `/api/todos` | Create new todo |
| PUT | `/api/todos/:id` | Update todo |
| DELETE | `/api/todos/:id` | Delete todo |
| GET | `/api/todos/stats` | Get statistics |
| GET | `/health` | Health check |

See [API_SPECIFICATION.md](./API_SPECIFICATION.md) for detailed API documentation.

## Database Commands

```bash
# Run migrations
npm run db:migrate

# Rollback last migration
npm run db:migrate:undo

# Run seeders
npm run db:seed

# Undo all seeders
npm run db:seed:undo

# Reset database (undo all, migrate, seed)
npm run db:reset
```

## Development

### Backend Structure

```
server/
├── src/
│   ├── config/           # Configuration files
│   ├── controllers/      # Request handlers
│   ├── middleware/       # Express middleware
│   ├── models/           # Sequelize models
│   ├── routes/           # API routes
│   ├── validators/       # Input validation
│   └── app.js           # Express app setup
├── database/
│   ├── migrations/       # Database migrations
│   └── seeders/         # Database seeders
└── server.js            # Server entry point
```

### Frontend Structure

```
client/
├── src/
│   ├── components/       # React components
│   ├── hooks/           # Custom hooks
│   ├── services/        # API services
│   ├── utils/           # Utility functions
│   ├── constants/       # App constants
│   └── App.jsx         # Root component
└── public/             # Static assets
```

## Features

- ✅ CRUD operations for todos
- ✅ Calendar view (daily, weekly, monthly)
- ✅ Rich text editor for descriptions
- ✅ Priority levels (low, medium, high)
- ✅ Status tracking (pending, in-progress, completed)
- ✅ Date and time scheduling
- ✅ Filtering and sorting
- ✅ Responsive design

## Database Schema

### Todos Table

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| title | VARCHAR(200) | Todo title |
| description | TEXT | Rich text description |
| datetime | TIMESTAMP | Date and time |
| date | DATE | Date only |
| priority | ENUM | low, medium, high |
| status | ENUM | pending, in-progress, completed |
| created_at | TIMESTAMP | Creation timestamp |
| updated_at | TIMESTAMP | Last update timestamp |

## Testing the API

You can test the API using curl:

```bash
# Health check
curl http://localhost:3000/health

# Get all todos
curl http://localhost:3000/api/todos

# Get todos for specific date
curl "http://localhost:3000/api/todos?date=2025-10-06"

# Create a todo
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Todo",
    "description": "Testing the API",
    "date": "2025-10-06",
    "priority": "high",
    "status": "pending"
  }'

# Update a todo
curl -X PUT http://localhost:3000/api/todos/<TODO_ID> \
  -H "Content-Type: application/json" \
  -d '{
    "status": "completed"
  }'

# Delete a todo
curl -X DELETE http://localhost:3000/api/todos/<TODO_ID>
```

## Troubleshooting

### Database Connection Issues

1. Ensure Docker is running
2. Check PostgreSQL container status:
   ```bash
   docker-compose ps
   ```
3. View PostgreSQL logs:
   ```bash
   docker-compose logs postgres
   ```

### Port Already in Use

```bash
# Kill process on port 3000
lsof -i :3000
kill -9 <PID>

# Kill process on port 5173
lsof -i :5173
kill -9 <PID>
```

### Reset Everything

```bash
# Stop all services
docker-compose down -v

# Remove node_modules and reinstall
cd server && rm -rf node_modules && npm install
cd ../client && rm -rf node_modules && npm install

# Start fresh
docker-compose up -d postgres
cd server && npm run db:migrate && npm run db:seed
```

## Switching Between Mock and Real API

The client can use either mock data (localStorage) or the real backend API.

To use **mock API** (for frontend-only development):
```env
# client/.env
VITE_USE_MOCK_API=true
```

To use **real backend** (default):
```env
# client/.env
VITE_USE_MOCK_API=false
```

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

ISC
