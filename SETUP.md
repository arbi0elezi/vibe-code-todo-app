# Development Setup Guide

This guide will help you set up the Calendaric Todo Application on your local development environment.

## Prerequisites

Ensure you have the following installed on your system:

- **Node.js** (v18.x or higher) - [Download](https://nodejs.org/)
- **npm** (v9.x or higher) or **yarn** (v1.22.x or higher)
- **Docker** (v20.x or higher) - [Download](https://www.docker.com/products/docker-desktop)
- **Docker Compose** (v2.x or higher) - Usually included with Docker Desktop
- **Git** - [Download](https://git-scm.com/)
- **Code Editor** - VS Code recommended

### Verify Installation

```bash
node --version        # Should output v18.x or higher
npm --version         # Should output v9.x or higher
docker --version      # Should output Docker version 20.x or higher
docker-compose --version  # Should output v2.x or higher
git --version         # Should output git version 2.x or higher
```

---

## Project Structure Setup

### 1. Initialize Project Directory

The project follows a monorepo structure with separate client and server directories:

```bash
mkdir add-todo-app
cd add-todo-app
```

### 2. Directory Structure

Create the following structure:

```
add-todo-app/
├── client/                 # Frontend React application
├── server/                 # Backend Node.js application
├── docs/                   # Documentation (already created)
├── docker-compose.yml      # Docker Compose configuration
├── .env.example           # Environment variables template
├── .gitignore             # Git ignore file
└── README.md              # Project README
```

---

## Backend Setup (Node.js + Express + Sequelize)

### 1. Initialize Backend

```bash
mkdir server
cd server
npm init -y
```

### 2. Install Backend Dependencies

```bash
# Core dependencies
npm install express cors dotenv morgan

# Database
npm install pg pg-hstore sequelize

# Validation and security
npm install express-validator helmet express-rate-limit

# Development dependencies
npm install --save-dev nodemon sequelize-cli
```

### 3. Backend Package.json Scripts

Update `server/package.json`:

```json
{
  "name": "todo-app-server",
  "version": "1.0.0",
  "description": "Backend for Calendaric Todo Application",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "db:migrate": "sequelize-cli db:migrate",
    "db:migrate:undo": "sequelize-cli db:migrate:undo",
    "db:seed": "sequelize-cli db:seed:all",
    "db:seed:undo": "sequelize-cli db:seed:undo:all",
    "db:reset": "sequelize-cli db:migrate:undo:all && sequelize-cli db:migrate && sequelize-cli db:seed:all"
  },
  "keywords": ["todo", "api", "express", "sequelize"],
  "author": "",
  "license": "ISC"
}
```

### 4. Backend Directory Structure

```bash
cd server
mkdir -p src/{config,controllers,middleware,models,routes,services,utils,validators}
mkdir -p database/{migrations,seeders}
```

Final backend structure:
```
server/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   └── todoController.js
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   └── validateRequest.js
│   ├── models/
│   │   ├── index.js
│   │   └── Todo.js
│   ├── routes/
│   │   └── todos.js
│   ├── services/
│   │   └── todoService.js
│   ├── utils/
│   │   └── logger.js
│   ├── validators/
│   │   └── todoValidator.js
│   └── app.js
├── database/
│   ├── migrations/
│   └── seeders/
├── .sequelizerc
├── server.js
├── .env
├── .env.example
└── package.json
```

### 5. Sequelize Configuration

Create `.sequelizerc` in the `server/` directory:

```javascript
const path = require('path');

module.exports = {
  'config': path.resolve('src/config', 'database.js'),
  'models-path': path.resolve('src', 'models'),
  'seeders-path': path.resolve('database', 'seeders'),
  'migrations-path': path.resolve('database', 'migrations')
};
```

### 6. Backend Environment Variables

Create `server/.env.example`:

```env
# Server Configuration
NODE_ENV=development
PORT=3000

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=todo_app
DB_USER=postgres
DB_PASSWORD=postgres

# CORS
ALLOWED_ORIGINS=http://localhost:5173

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

Create `server/.env` by copying from `.env.example`:
```bash
cp .env.example .env
```

---

## Frontend Setup (React + Vite)

### 1. Create Vite React Application

```bash
cd ..  # Back to project root
npm create vite@latest client -- --template react
cd client
```

### 2. Install Frontend Dependencies

```bash
# Core dependencies
npm install axios

# Date manipulation (optional but recommended)
npm install date-fns

# Development dependencies
npm install --save-dev
```

### 3. Frontend Package.json Scripts

The `client/package.json` should have:

```json
{
  "name": "todo-app-client",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint .",
    "format": "prettier --write \"src/**/*.{js,jsx,css}\""
  }
}
```

### 4. Frontend Directory Structure

```bash
cd client/src
mkdir -p components/{common,calendar,todo} hooks services utils styles constants
```

Final frontend structure:
```
client/
├── public/
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   └── ErrorMessage.jsx
│   │   ├── calendar/
│   │   │   ├── CalendarView.jsx
│   │   │   ├── CalendarGrid.jsx
│   │   │   ├── CalendarDay.jsx
│   │   │   └── CalendarHeader.jsx
│   │   └── todo/
│   │       ├── TodoForm.jsx
│   │       ├── TodoList.jsx
│   │       └── TodoItem.jsx
│   ├── hooks/
│   │   ├── useTodos.js
│   │   ├── useCalendar.js
│   │   ├── useForm.js
│   │   └── useDebounce.js
│   ├── services/
│   │   ├── api.js
│   │   └── todoService.js
│   ├── utils/
│   │   ├── dateHelpers.js
│   │   └── validators.js
│   ├── styles/
│   │   ├── index.css
│   │   ├── calendar.css
│   │   └── todo.css
│   ├── constants/
│   │   └── index.js
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── .env
├── .env.example
├── index.html
├── vite.config.js
└── package.json
```

### 5. Frontend Environment Variables

Create `client/.env.example`:

```env
VITE_API_URL=http://localhost:3000/api
```

Create `client/.env`:
```bash
cp .env.example .env
```

### 6. Vite Configuration

Update `client/vite.config.js`:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true
      }
    }
  }
})
```

---

## Docker Setup

### 1. Create Docker Compose File

Create `docker-compose.yml` in the project root:

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    container_name: todo-app-db
    restart: unless-stopped
    environment:
      POSTGRES_DB: ${DB_NAME:-todo_app}
      POSTGRES_USER: ${DB_USER:-postgres}
      POSTGRES_PASSWORD: ${DB_PASSWORD:-postgres}
    ports:
      - "${DB_PORT:-5432}:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    networks:
      - todo-app-network
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${DB_USER:-postgres}"]
      interval: 10s
      timeout: 5s
      retries: 5

volumes:
  postgres_data:
    driver: local

networks:
  todo-app-network:
    driver: bridge
```

### 2. Create Root Environment File

Create `.env` in project root:

```env
# Database Configuration
DB_NAME=todo_app
DB_USER=postgres
DB_PASSWORD=postgres
DB_PORT=5432
```

### 3. Backend Dockerfile (Optional)

Create `server/Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]
```

### 4. Frontend Dockerfile (Optional)

Create `client/Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev"]
```

---

## Git Setup

### 1. Create .gitignore

Create `.gitignore` in project root:

```gitignore
# Dependencies
node_modules/
client/node_modules/
server/node_modules/

# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Build outputs
client/dist/
client/build/
server/dist/
server/build/

# Logs
logs/
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# OS files
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/
*.swp
*.swo

# Docker
postgres_data/

# Test coverage
coverage/
.nyc_output/
```

### 2. Initialize Git Repository

```bash
git init
git add .
git commit -m "Initial project setup"
```

---

## Running the Application

### Method 1: Using Docker Compose (Recommended for Database)

#### 1. Start PostgreSQL Database

```bash
docker-compose up -d postgres
```

#### 2. Wait for Database to be Ready

```bash
docker-compose logs -f postgres
# Wait for "database system is ready to accept connections"
```

#### 3. Run Database Migrations

```bash
cd server
npm run db:migrate
```

#### 4. (Optional) Seed Database

```bash
npm run db:seed
```

#### 5. Start Backend Server

```bash
# In server/ directory
npm run dev
```

Backend should be running at `http://localhost:3000`

#### 6. Start Frontend Application

```bash
# In client/ directory (new terminal)
npm run dev
```

Frontend should be running at `http://localhost:5173`

---

### Method 2: Full Docker Compose (All Services)

If you've created Dockerfiles for backend and frontend:

#### 1. Update docker-compose.yml

Add backend and frontend services to `docker-compose.yml`:

```yaml
services:
  # ... postgres service ...

  backend:
    build:
      context: ./server
      dockerfile: Dockerfile
    container_name: todo-app-backend
    restart: unless-stopped
    environment:
      NODE_ENV: development
      PORT: 3000
      DB_HOST: postgres
      DB_PORT: 5432
      DB_NAME: ${DB_NAME:-todo_app}
      DB_USER: ${DB_USER:-postgres}
      DB_PASSWORD: ${DB_PASSWORD:-postgres}
    ports:
      - "3000:3000"
    depends_on:
      postgres:
        condition: service_healthy
    networks:
      - todo-app-network
    volumes:
      - ./server:/app
      - /app/node_modules

  frontend:
    build:
      context: ./client
      dockerfile: Dockerfile
    container_name: todo-app-frontend
    restart: unless-stopped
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
```

#### 2. Start All Services

```bash
docker-compose up -d
```

#### 3. View Logs

```bash
docker-compose logs -f
```

#### 4. Run Migrations Inside Container

```bash
docker-compose exec backend npm run db:migrate
docker-compose exec backend npm run db:seed
```

---

## Database Management

### Common Sequelize Commands

```bash
# Create a new migration
npx sequelize-cli migration:generate --name migration-name

# Run all pending migrations
npm run db:migrate

# Undo last migration
npm run db:migrate:undo

# Undo all migrations
npm run db:migrate:undo:all

# Create a new seeder
npx sequelize-cli seed:generate --name seed-name

# Run all seeders
npm run db:seed

# Undo all seeders
npm run db:seed:undo:all

# Reset database (undo all, migrate, seed)
npm run db:reset
```

### Connect to PostgreSQL

```bash
# Using Docker
docker-compose exec postgres psql -U postgres -d todo_app

# Using local psql client
psql -h localhost -U postgres -d todo_app
```

### Useful PostgreSQL Commands

```sql
-- List all tables
\dt

-- Describe table structure
\d todos

-- View all todos
SELECT * FROM todos;

-- Count todos
SELECT COUNT(*) FROM todos;

-- Exit psql
\q
```

---

## Development Workflow

### 1. Starting Development

```bash
# Terminal 1 - Start database
docker-compose up -d postgres

# Terminal 2 - Start backend
cd server
npm run dev

# Terminal 3 - Start frontend
cd client
npm run dev
```

### 2. Stopping Development

```bash
# Stop backend and frontend (Ctrl+C in their terminals)

# Stop database
docker-compose down
```

### 3. Clean Restart

```bash
# Stop all services
docker-compose down

# Remove volumes (⚠️ This deletes all data)
docker-compose down -v

# Start fresh
docker-compose up -d postgres
cd server && npm run db:migrate && npm run db:seed
npm run dev
```

---

## Troubleshooting

### Port Already in Use

```bash
# Find process using port 3000
lsof -i :3000
# or
netstat -ano | findstr :3000  # Windows

# Kill the process
kill -9 <PID>
```

### Database Connection Issues

1. Ensure PostgreSQL is running:
   ```bash
   docker-compose ps
   ```

2. Check database logs:
   ```bash
   docker-compose logs postgres
   ```

3. Verify connection settings in `.env`

4. Test connection:
   ```bash
   docker-compose exec postgres pg_isready -U postgres
   ```

### Sequelize Migration Errors

1. Check migration files for syntax errors
2. Ensure database is accessible
3. Check Sequelize configuration in `src/config/database.js`
4. Try rolling back and re-running:
   ```bash
   npm run db:migrate:undo
   npm run db:migrate
   ```

### Frontend Can't Connect to Backend

1. Verify backend is running on port 3000
2. Check CORS configuration in backend
3. Verify `VITE_API_URL` in `client/.env`
4. Check browser console for errors
5. Test API directly: `curl http://localhost:3000/api/todos`

### Docker Issues

```bash
# Remove all containers
docker-compose down

# Remove volumes
docker-compose down -v

# Rebuild containers
docker-compose build --no-cache

# View container logs
docker-compose logs -f [service-name]

# Execute command in container
docker-compose exec [service-name] [command]
```

---

## Next Steps

After setup is complete:

1. ✅ Verify all services are running
2. ✅ Test database connection
3. ✅ Run migrations and seeders
4. ✅ Test API endpoints using Postman/cURL
5. ✅ Access frontend at `http://localhost:5173`
6. 🚀 Start building features!

---

## Recommended VS Code Extensions

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **ES7+ React/Redux/React-Native snippets** - React snippets
- **Docker** - Docker file support
- **PostgreSQL** - PostgreSQL support
- **Thunder Client** or **REST Client** - API testing
- **GitLens** - Git integration
- **Auto Rename Tag** - HTML/JSX tag renaming

---

## Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [Sequelize Documentation](https://sequelize.org/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Docker Documentation](https://docs.docker.com/)
- [Axios Documentation](https://axios-http.com/)
