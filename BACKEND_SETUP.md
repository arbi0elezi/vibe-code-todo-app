# Backend Setup Guide

Complete guide for setting up and running the Node.js backend with PostgreSQL.

## Quick Setup (5 minutes)

### 1. Start PostgreSQL

```bash
# From project root
docker-compose up -d postgres

# Verify it's running
docker-compose ps
```

### 2. Install Dependencies

```bash
cd server
npm install
```

### 3. Run Database Migrations

```bash
npm run db:migrate
```

### 4. Seed Database (Optional)

```bash
npm run db:seed
```

### 5. Start Server

```bash
npm run dev
```

Server should be running at `http://localhost:3000`

Test with: `curl http://localhost:3000/health`

## Detailed Setup

### Environment Configuration

Copy `.env.example` to `.env` and configure:

```env
NODE_ENV=development
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=todo_app
DB_USER=postgres
DB_PASSWORD=postgres

ALLOWED_ORIGINS=http://localhost:5173

RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Database Setup Options

#### Option 1: Docker (Recommended)

```bash
# Start PostgreSQL
docker-compose up -d postgres

# Check status
docker-compose ps

# View logs
docker-compose logs -f postgres

# Stop PostgreSQL
docker-compose down

# Stop and remove volumes (deletes all data)
docker-compose down -v
```

#### Option 2: Local PostgreSQL

If you have PostgreSQL installed locally:

```bash
# Create database
psql -U postgres
CREATE DATABASE todo_app;
\q

# Update .env with your local credentials
DB_HOST=localhost
DB_USER=your_postgres_user
DB_PASSWORD=your_postgres_password
```

### Database Migrations

Sequelize migrations handle database schema changes.

```bash
# Run all pending migrations
npm run db:migrate

# Rollback last migration
npm run db:migrate:undo

# Rollback all migrations
npm run db:migrate:undo:all

# Create new migration
npx sequelize-cli migration:generate --name your-migration-name
```

### Database Seeders

Seeders populate the database with sample data.

```bash
# Run all seeders
npm run db:seed

# Undo all seeders
npm run db:seed:undo

# Create new seeder
npx sequelize-cli seed:generate --name your-seed-name
```

### Database Management

#### Connect to PostgreSQL CLI

```bash
# Using Docker
docker-compose exec postgres psql -U postgres -d todo_app

# Using local psql
psql -h localhost -U postgres -d todo_app
```

#### Useful PostgreSQL Commands

```sql
-- List all tables
\dt

-- Describe todos table
\d todos

-- View all todos
SELECT * FROM todos;

-- Count todos
SELECT COUNT(*) FROM todos;

-- View todos by date
SELECT * FROM todos WHERE date = '2025-10-06';

-- Delete all todos
TRUNCATE TABLE todos;

-- Exit
\q
```

## NPM Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Start server (production) |
| `npm run dev` | Start server with nodemon (development) |
| `npm run db:migrate` | Run database migrations |
| `npm run db:migrate:undo` | Rollback last migration |
| `npm run db:seed` | Run database seeders |
| `npm run db:seed:undo` | Undo all seeders |
| `npm run db:reset` | Reset database (undo all, migrate, seed) |

## API Testing

### Health Check

```bash
curl http://localhost:3000/health
```

Expected response:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2025-10-06T22:00:00.000Z"
}
```

### Get All Todos

```bash
curl http://localhost:3000/api/todos
```

### Get Todos with Filters

```bash
# Filter by date
curl "http://localhost:3000/api/todos?date=2025-10-06"

# Filter by date range
curl "http://localhost:3000/api/todos?startDate=2025-10-01&endDate=2025-10-31"

# Filter by status
curl "http://localhost:3000/api/todos?status=pending"

# Filter by priority
curl "http://localhost:3000/api/todos?priority=high"

# Combine filters with sorting
curl "http://localhost:3000/api/todos?status=pending&sort=priority&order=DESC"
```

### Create Todo

```bash
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Task",
    "description": "<p>Task description with <strong>rich text</strong></p>",
    "datetime": "2025-10-06T14:00:00.000Z",
    "priority": "high",
    "status": "pending"
  }'
```

### Update Todo

```bash
curl -X PUT http://localhost:3000/api/todos/YOUR_TODO_ID \
  -H "Content-Type: application/json" \
  -d '{
    "status": "completed",
    "priority": "medium"
  }'
```

### Delete Todo

```bash
curl -X DELETE http://localhost:3000/api/todos/YOUR_TODO_ID
```

### Get Statistics

```bash
curl http://localhost:3000/api/todos/stats
```

## Architecture

### Code-First Approach with Sequelize

This project uses a **code-first** approach where:

1. **Models** define the database schema in JavaScript
2. **Migrations** are generated from models to create/modify database tables
3. **Seeders** populate initial data

### Project Structure

```
server/
├── src/
│   ├── config/
│   │   └── database.js          # Sequelize configuration
│   ├── controllers/
│   │   └── todoController.js     # Business logic handlers
│   ├── middleware/
│   │   ├── errorHandler.js       # Error handling
│   │   └── validateRequest.js    # Request validation
│   ├── models/
│   │   ├── index.js             # Sequelize initialization
│   │   └── Todo.js              # Todo model definition
│   ├── routes/
│   │   └── todos.js             # API route definitions
│   ├── validators/
│   │   └── todoValidator.js      # Input validation rules
│   └── app.js                   # Express app configuration
├── database/
│   ├── migrations/
│   │   └── *-create-todos-table.js
│   └── seeders/
│       └── *-demo-todos.js
├── .env                         # Environment variables
├── .sequelizerc                 # Sequelize CLI configuration
├── package.json
└── server.js                    # Server entry point
```

### Middleware Stack

The Express app uses the following middleware in order:

1. **helmet** - Security headers
2. **cors** - CORS configuration
3. **express.json** - JSON body parsing
4. **express.urlencoded** - URL-encoded body parsing
5. **morgan** - HTTP request logging (dev only)
6. **rate-limit** - API rate limiting
7. **routes** - API routes
8. **errorHandler** - Global error handling
9. **notFoundHandler** - 404 handling

### Error Handling

The backend provides comprehensive error handling:

- **Sequelize validation errors** - Converted to 400 Bad Request
- **Unique constraint errors** - Converted to 409 Conflict
- **Database errors** - Converted to 500 Internal Server Error
- **Validation errors** - Detailed field-level errors with 400 status
- **Not found errors** - 404 with descriptive message

All errors follow a consistent format:
```json
{
  "success": false,
  "error": {
    "message": "Error description",
    "code": "ERROR_CODE",
    "details": []
  }
}
```

### Input Validation

Using `express-validator` for comprehensive input validation:

- **Title**: Required, 1-200 characters
- **Description**: Optional, max 5000 characters
- **Date**: Required (YYYY-MM-DD format) if datetime not provided
- **Datetime**: Optional (ISO 8601 format)
- **Priority**: Optional, one of: low, medium, high
- **Status**: Optional, one of: pending, in-progress, completed

## Security Features

1. **Helmet.js** - Sets security HTTP headers
2. **CORS** - Configurable cross-origin resource sharing
3. **Rate Limiting** - Prevents API abuse (100 requests per 15 minutes)
4. **Input Validation** - Validates and sanitizes all inputs
5. **SQL Injection Protection** - Sequelize parameterized queries
6. **Request Size Limits** - 10MB maximum request body

## Performance Optimizations

1. **Database Indexing** - Indexes on date, status, priority fields
2. **Connection Pooling** - Sequelize pool configuration (max 5 connections)
3. **Pagination** - Limit/offset support for large datasets
4. **Efficient Queries** - Optimized Sequelize queries with proper where clauses

## Troubleshooting

### Port Already in Use

```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>
```

### Database Connection Failed

1. Check PostgreSQL is running:
   ```bash
   docker-compose ps
   ```

2. Check PostgreSQL logs:
   ```bash
   docker-compose logs postgres
   ```

3. Verify database credentials in `.env`

4. Test connection:
   ```bash
   docker-compose exec postgres pg_isready -U postgres
   ```

### Migration Errors

1. Check migration file syntax
2. Ensure database is accessible
3. Try rolling back and re-running:
   ```bash
   npm run db:migrate:undo
   npm run db:migrate
   ```

### "Column does not exist" Error

This usually means migrations haven't been run:
```bash
npm run db:migrate
```

### Seed Data Not Showing

```bash
# Check if seeds ran
psql -h localhost -U postgres -d todo_app -c "SELECT COUNT(*) FROM todos;"

# Re-run seeds
npm run db:seed:undo
npm run db:seed
```

### Server Won't Start

1. Check for syntax errors in JavaScript files
2. Verify all dependencies are installed:
   ```bash
   npm install
   ```
3. Check environment variables in `.env`
4. View detailed error logs

## Production Deployment

### Environment Variables

Set the following for production:

```env
NODE_ENV=production
PORT=3000
DB_HOST=your-production-db-host
DB_NAME=your-production-db-name
DB_USER=your-production-db-user
DB_PASSWORD=your-production-db-password
ALLOWED_ORIGINS=https://your-frontend-domain.com
```

### Database Setup

1. Create production PostgreSQL database
2. Run migrations:
   ```bash
   NODE_ENV=production npm run db:migrate
   ```
3. Optionally seed data:
   ```bash
   NODE_ENV=production npm run db:seed
   ```

### Running in Production

```bash
NODE_ENV=production npm start
```

### Deployment Platforms

#### Railway

1. Create new project
2. Add PostgreSQL database
3. Connect GitHub repository
4. Set environment variables
5. Deploy

#### Render

1. Create new Web Service
2. Add PostgreSQL database
3. Connect GitHub repository
4. Set environment variables
5. Add build command: `npm install`
6. Add start command: `npm start`

#### Heroku

1. Create new app
2. Add Heroku Postgres addon
3. Deploy from GitHub
4. Run migrations: `heroku run npm run db:migrate`

## Monitoring & Logs

### View Server Logs

```bash
# Development
# Logs appear in terminal where you ran `npm run dev`

# Docker logs (if running in container)
docker-compose logs -f backend
```

### Database Logs

```bash
docker-compose logs -f postgres
```

### Health Monitoring

Monitor the `/health` endpoint:
```bash
curl http://localhost:3000/health
```

## Next Steps

1. ✅ Backend is running
2. ✅ Database is connected
3. ✅ Migrations completed
4. ✅ Test API endpoints
5. 🚀 Start frontend and test integration

See main [README.md](./README.md) for full application setup.
