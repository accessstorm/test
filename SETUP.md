# Task Manager - Complete Setup Guide

This guide will help you set up both the frontend and backend for the Task Manager application.

## 🏗️ Project Structure

```
task-app/
├── app/                    # Next.js Frontend
│   ├── lib/               # API utilities
│   ├── login/             # Login page
│   ├── signup/            # Signup page
│   ├── dashboard/         # Dashboard page
│   └── tasks/[id]/        # Task edit page
├── backend/               # Express.js Backend
│   ├── src/
│   │   ├── models/        # MongoDB models
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Custom middleware
│   │   └── utils/         # Utility functions
│   └── package.json
└── SETUP.md
```

## 🚀 Quick Start

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env file with your configuration
# Update MONGODB_URI and JWT_SECRET

# Start MongoDB (choose one):
# Option A: Local MongoDB
mongod

# Option B: MongoDB Atlas (cloud)
# Update MONGODB_URI in .env with your Atlas connection string

# Start backend server
npm run dev
```

### 2. Frontend Setup

```bash
# Navigate to project root
cd ..

# Install dependencies (if not already done)
npm install

# Start frontend development server
npm run dev
```

### 3. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/health

## 🔧 Configuration

### Backend Environment Variables (.env)

```env
# Database
MONGODB_URI=mongodb://localhost:27017/task-manager

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

# Server
PORT=5000
NODE_ENV=development

# CORS
FRONTEND_URL=http://localhost:3000
```

### Frontend Environment Variables (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## 📊 Database Setup

### Option 1: Local MongoDB

1. Install MongoDB locally
2. Start MongoDB service: `mongod`
3. Use connection string: `mongodb://localhost:27017/task-manager`

### Option 2: MongoDB Atlas (Recommended)

1. Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get connection string
4. Update `MONGODB_URI` in backend `.env`

## 🧪 Testing the Setup

### 1. Test Backend API

```bash
# Health check
curl http://localhost:5000/health

# Register user
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

### 2. Test Frontend

1. Open http://localhost:3000
2. Create a new account
3. Login with your credentials
4. Add, edit, and delete tasks

## 🔐 Authentication Flow

1. **Signup**: User creates account → Backend creates user in MongoDB
2. **Login**: User logs in → Backend returns JWT token
3. **Protected Routes**: Frontend sends JWT in Authorization header
4. **Task Operations**: All task operations require valid JWT

## 📝 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register user
- `POST /api/auth/login` - Login user

### Tasks (Protected)
- `GET /api/tasks` - Get all user tasks
- `POST /api/tasks` - Create new task
- `GET /api/tasks/:id` - Get specific task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## 🛠️ Development Commands

### Backend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
```

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
```

## 🚨 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in `.env`
   - Verify network access (for Atlas)

2. **CORS Errors**
   - Check `FRONTEND_URL` in backend `.env`
   - Ensure frontend is running on correct port

3. **JWT Token Errors**
   - Check `JWT_SECRET` is set in backend `.env`
   - Verify token is being sent in Authorization header

4. **Port Conflicts**
   - Backend default: 5000
   - Frontend default: 3000
   - Update ports in `.env` files if needed

### Logs

- Backend logs: Check terminal where `npm run dev` is running
- Frontend logs: Check browser console
- MongoDB logs: Check MongoDB service logs

## 🎯 Next Steps

1. **Production Deployment**
   - Use environment-specific configurations
   - Set up proper JWT secrets
   - Configure production MongoDB

2. **Additional Features**
   - Task categories/tags
   - Due dates
   - File attachments
   - Real-time updates

3. **Security Enhancements**
   - Rate limiting
   - Input sanitization
   - HTTPS enforcement

## 📞 Support

If you encounter any issues:
1. Check the troubleshooting section
2. Verify all environment variables are set
3. Ensure all services are running
4. Check the console logs for error messages
