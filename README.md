# EdBlogs2 - React.js + Node.js Blog Platform

A full-stack blog application built with **React.js frontend** and **Node.js backend**, replicating the functionality of a Next.js blog with **MySQL database integration**.

## 📋 Project Structure

```
edblogs2/
├── frontend/          # React.js application
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── lib/           # Utilities and API
│   │   └── types/         # TypeScript interfaces
│   ├── package.json
│   └── vite.config.ts
├── backend/           # Node.js API server
│   ├── config/           # Database configuration
│   ├── routes/           # API routes
│   ├── database/         # SQL schema and seeds
│   └── server.js
└── README.md
```

## 🚀 Features

- **Frontend (React.js)**:
  - Modern React with TypeScript
  - React Router for navigation
  - Tailwind CSS for styling
  - Axios for API calls
  - Responsive design

- **Backend (Node.js)**:
  - Express.js server
  - MySQL database integration
  - RESTful API endpoints
  - CORS enabled
  - Environment configuration

- **Database**:
  - MySQL with proper relationships
  - Posts, Categories, Tags system
  - Full-text search capability

## 📦 Installation & Setup

### Prerequisites
- Node.js (v18+ recommended)
- MySQL Server
- Git

### 1. Clone the Repository
```bash
git clone <repository-url>
cd edblogs2
```

### 2. Database Setup
1. Create MySQL database:
```sql
CREATE DATABASE edblogs;
```

2. Run schema and seed files:
```bash
mysql -u root -p edblogs < backend/database/schema.sql
mysql -u root -p edblogs < backend/database/seed.sql
```

### 3. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your database credentials
npm run dev
```

### 4. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## 🔧 Configuration

### Backend Environment Variables (.env)
```env
DB_HOST=127.0.0.1
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=edblogs
DB_PORT=3306
PORT=5000
CLIENT_URL=http://localhost:3000
```

## 🌐 API Endpoints

### Posts
- `GET /api/posts` - Get all posts (with pagination & search)
- `GET /api/posts/:slug` - Get single post
- `GET /api/posts/category/:categorySlug` - Get posts by category
- `GET /api/posts/tag/:tagSlug` - Get posts by tag

### Categories
- `GET /api/categories` - Get all categories with counts

### Tags
- `GET /api/tags` - Get all tags with counts

### Health Check
- `GET /health` - Server health check

## 💻 Development

### Start Development Servers

**Backend** (Port 5000):
```bash
cd backend
npm run dev
```

**Frontend** (Port 3000):
```bash
cd frontend
npm run dev
```

### Build for Production

**Backend**:
```bash
cd backend
npm start
```

**Frontend**:
```bash
cd frontend
npm run build
npm run preview
```

## 🆚 React.js vs Next.js Differences

| Feature | React.js (This Project) | Next.js |
|---------|-------------------------|---------|
| **Routing** | React Router (client-side) | File-based routing |
| **Backend** | Separate Node.js server | Built-in API routes |
| **Database** | Express + MySQL2 | API routes + MySQL2 |
| **Rendering** | Client-side only | SSR/SSG/ISR |
| **Setup** | Manual configuration | Zero-config |
| **Deployment** | Two separate deployments | Single deployment |

## 🎯 Key Learning Points for Interview

### 1. **Architecture Differences**:
- **React**: Library for UI, requires additional tools
- **Next.js**: Full-stack framework with built-in features

### 2. **Database Connection**:
- **React Project**: Separate Express server with MySQL2
- **Next.js**: API routes in same application

### 3. **Routing**:
- **React**: Client-side routing with React Router
- **Next.js**: File-system based routing

### 4. **State Management**:
- **React**: Manual state with hooks, external libraries
- **Next.js**: Same + server-side data fetching

### 5. **SEO & Performance**:
- **React**: Client-side rendering (CSR)
- **Next.js**: Server-side rendering (SSR) + Static generation

## 📝 Sample Interview Questions & Answers

**Q: How do you connect to MySQL in React vs Next.js?**

**A: In React.js**, you need a separate backend server (like Express) that connects to MySQL and provides API endpoints. The React frontend makes HTTP requests to these endpoints.

**In Next.js**, you can create API routes within the same application that directly connect to MySQL, eliminating the need for a separate backend server.

**Q: What are the advantages of each approach?**

**React + Node.js**:
- Clear separation of concerns
- Can scale backend independently  
- Can use backend for multiple frontends
- More control over server configuration

**Next.js**:
- Simpler deployment (single app)
- Built-in optimizations
- Better SEO with SSR
- Faster development setup

## 🔍 File Structure Explanation

### Frontend Key Files:
- `App.tsx` - Main application with routing
- `lib/api.ts` - API communication layer
- `lib/utils.ts` - Utility functions (CSS class merging)
- `types/index.ts` - TypeScript interfaces
- `components/` - Reusable UI components

### Backend Key Files:
- `server.js` - Express server setup
- `config/database.js` - MySQL connection pool
- `routes/` - API endpoint handlers
- `database/` - SQL schema and sample data

## 🚀 Deployment

1. **Frontend**: Deploy to Vercel, Netlify, or any static hosting
2. **Backend**: Deploy to Railway, Render, or any Node.js hosting
3. **Database**: Use PlanetScale, Railway MySQL, or any MySQL hosting

## 📚 Technologies Used

**Frontend**:
- React 18 + TypeScript
- Vite (build tool)
- React Router DOM
- Tailwind CSS
- Axios

**Backend**:
- Node.js + Express
- MySQL2 (database driver)
- CORS, Helmet, Compression
- dotenv

This project demonstrates a complete understanding of both React.js and Next.js approaches to building full-stack web applications!