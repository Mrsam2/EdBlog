# Quick Setup Guide

## 1. Database Setup
```sql
CREATE DATABASE edblogs;
```

## 2. Install Dependencies
```bash
# Backend
cd backend
npm install

# Frontend  
cd ../frontend
npm install
```

## 3. Configure Environment
```bash
# Backend - copy and edit .env
cd backend
cp .env.example .env
```

## 4. Setup Database
```bash
mysql -u root -p edblogs < backend/database/schema.sql
mysql -u root -p edblogs < backend/database/seed.sql
```

## 5. Start Development
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend  
cd frontend
npm run dev
```

## 6. Access Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Health Check: http://localhost:5000/health

## Common Issues

1. **Database Connection Failed**: Check .env credentials
2. **CORS Error**: Ensure CLIENT_URL matches frontend URL
3. **Port Already in Use**: Change PORT in .env or kill existing process

## API Testing
```bash
# Test endpoints
curl http://localhost:5000/health
curl http://localhost:5000/api/posts
curl http://localhost:5000/api/categories
curl http://localhost:5000/api/tags
```