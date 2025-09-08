# MongoDB Setup Guide

## Option 1: MongoDB Atlas (Cloud - Recommended) 🌟

### Step 1: Create MongoDB Atlas Account
1. Go to https://www.mongodb.com/atlas
2. Click "Try Free" and sign up
3. Choose "Build a new app" → "I'm learning MongoDB"

### Step 2: Create a Cluster
1. Choose "Shared" (Free tier)
2. Select a cloud provider (AWS, Google Cloud, or Azure)
3. Choose a region close to you
4. Name your cluster (e.g., "task-manager-cluster")
5. Click "Create Cluster"

### Step 3: Set Up Database Access
1. Go to "Database Access" in the left sidebar
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Create a username and password (save these!)
5. Set privileges to "Read and write to any database"
6. Click "Add User"

### Step 4: Set Up Network Access
1. Go to "Network Access" in the left sidebar
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development)
4. Click "Confirm"

### Step 5: Get Connection String
1. Go to "Database" in the left sidebar
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Select "Node.js" and version "4.1 or later"
5. Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)

### Step 6: Update Your .env File
Replace the MONGODB_URI in `backend/.env`:

```env
MONGODB_URI=mongodb+srv://your-username:your-password@your-cluster.mongodb.net/task-manager?retryWrites=true&w=majority
```

**Important**: Replace `your-username`, `your-password`, and `your-cluster` with your actual values!

---

## Option 2: Local MongoDB Installation

### For Windows:
1. Download MongoDB Community Server from: https://www.mongodb.com/try/download/community
2. Run the installer
3. Choose "Complete" installation
4. Install MongoDB as a Windows Service
5. Install MongoDB Compass (optional GUI)

### Start MongoDB Service:
```bash
# In Command Prompt as Administrator
net start MongoDB
```

### Update .env file:
```env
MONGODB_URI=mongodb://localhost:27017/task-manager
```

---

## Test Your Connection

After setting up either option, test your backend:

```bash
cd backend
npm run dev
```

You should see:
```
✅ MongoDB connected successfully
🚀 Server running on port 5000
```

If you see connection errors, double-check your connection string in the .env file.
