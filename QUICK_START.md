# Quick Start Guide

## 🚀 Get Up and Running in 5 Minutes

### Prerequisites
- Docker & Docker Compose installed
- Node.js 18+ installed
- npm installed

---

## Backend (Already Running! ✅)

Your backend is already up and running! Here's what's active:

### Services Status
```bash
# Check services
docker-compose ps
```

**Running:**
- ✅ PostgreSQL: `localhost:5432`
- ✅ Backend API: `http://localhost:3000`

### Test Backend
```bash
# Health check
curl http://localhost:3000/health

# Get todos
curl http://localhost:3000/api/todos
```

---

## Frontend (Next Step)

### 1. Install Dependencies
```bash
cd client
npm install
```

### 2. Configure Environment
Edit `client/.env`:
```env
VITE_API_URL=http://localhost:3000/api
VITE_USE_MOCK_API=false
```

### 3. Start Frontend
```bash
npm run dev
```

Frontend will be available at: **http://localhost:5173**

---

## Quick Commands

### Start Everything
```bash
# Start all services
docker-compose up -d

# Start frontend
cd client && npm run dev
```

### Stop Everything
```bash
# Stop frontend: Ctrl+C in terminal

# Stop Docker services
docker-compose down
```

### View Logs
```bash
# Backend logs
docker-compose logs -f backend

# Database logs
docker-compose logs -f postgres
```

### Reset Database
```bash
# Stop and remove all data
docker-compose down -v

# Start fresh
docker-compose up -d postgres

# Wait 5 seconds, then run migrations
docker run --rm --network add-todo-app_todo-app-network \
  -v "$(pwd)/server":/app -w /app \
  -e DB_HOST=postgres -e DB_USER=postgres -e DB_PASSWORD=postgres \
  -e DB_NAME=todo_app node:18-alpine \
  sh -c "npm install --silent && npx sequelize-cli db:migrate && npx sequelize-cli db:seed:all"

# Restart backend
docker-compose restart backend
```

---

## API Quick Reference

### Get All Todos
```bash
curl http://localhost:3000/api/todos
```

### Filter by Date
```bash
curl "http://localhost:3000/api/todos?date=2025-10-06"
```

### Create Todo
```bash
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My New Task",
    "description": "Task description",
    "datetime": "2025-10-10T14:00:00.000Z",
    "priority": "high",
    "status": "pending"
  }'
```

### Update Todo
```bash
curl -X PUT http://localhost:3000/api/todos/{TODO_ID} \
  -H "Content-Type: application/json" \
  -d '{"status": "completed"}'
```

### Delete Todo
```bash
curl -X DELETE http://localhost:3000/api/todos/{TODO_ID}
```

### Get Statistics
```bash
curl http://localhost:3000/api/todos/stats
```

---

## Troubleshooting

### Port Already in Use
```bash
# Find and kill process on port 3000
lsof -i :3000
kill -9 <PID>

# Find and kill process on port 5173
lsof -i :5173
kill -9 <PID>
```

### Backend Not Responding
```bash
# Check logs
docker-compose logs backend

# Restart backend
docker-compose restart backend
```

### Database Issues
```bash
# Check PostgreSQL status
docker-compose ps postgres

# View database logs
docker-compose logs postgres

# Connect to database
docker-compose exec postgres psql -U postgres -d todo_app
```

### Frontend Can't Connect to Backend
1. Check backend is running: `curl http://localhost:3000/health`
2. Verify `client/.env` has `VITE_USE_MOCK_API=false`
3. Check CORS settings in backend
4. Restart frontend dev server

---

## Development Workflow

### Typical Daily Workflow
```bash
# 1. Start Docker services
docker-compose up -d

# 2. Wait for services to be healthy
docker-compose ps

# 3. Start frontend dev server
cd client && npm run dev

# 4. Open browser to http://localhost:5173

# 5. Make changes, hot reload will update automatically

# 6. When done, stop services
# Press Ctrl+C in frontend terminal
docker-compose down
```

---

## File Structure

```
add-todo-app/
├── client/              # React frontend
│   ├── src/
│   ├── .env            # Frontend config
│   └── package.json
├── server/              # Node.js backend
│   ├── src/
│   ├── database/
│   ├── .env            # Backend config
│   └── package.json
├── docker-compose.yml   # Docker services
└── README.md
```

---

## Environment Variables

### Backend (.env)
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

### Frontend (.env)
```env
VITE_API_URL=http://localhost:3000/api
VITE_USE_MOCK_API=false
```

---

## Next Steps

1. ✅ Backend is running
2. 🔜 Start frontend (`cd client && npm run dev`)
3. 🔜 Open browser to `http://localhost:5173`
4. 🔜 Start building features!

---

## Need Help?

- Check [README.md](./README.md) for detailed info
- See [BACKEND_SETUP.md](./BACKEND_SETUP.md) for backend details
- View [API_SPECIFICATION.md](./API_SPECIFICATION.md) for API docs
- Read [DEPLOYMENT_SUCCESS.md](./DEPLOYMENT_SUCCESS.md) for deployment status

---

**Status**: ✅ Backend Ready | 🔜 Frontend Next  
**Last Updated**: October 6, 2025
