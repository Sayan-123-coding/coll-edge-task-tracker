<<<<<<< HEAD
# 📋 Task Tracker - Full Stack MERN Application

A modern, production-ready Task Management Web Application built with the MERN Stack (MongoDB, Express.js, React.js, Node.js). Features a stunning dark-themed SaaS-style dashboard with full CRUD operations, search, filter, sort, and real-time UI updates.

![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb)
![Express](https://img.shields.io/badge/Express-4.21-000000?style=flat-square&logo=express)
![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=flat-square&logo=vite)
![Ant Design](https://img.shields.io/badge/Ant_Design-5.22-0170FE?style=flat-square&logo=antdesign)

---

## 🚀 Project Overview

Task Tracker is a full-stack CRUD Task Management application that allows users to create, read, update, and delete tasks. The application features a premium dark-themed dashboard with glassmorphism effects, smooth animations, and a responsive design that works seamlessly on both desktop and mobile devices.

### ✨ Key Features

- **Full CRUD Operations** - Create, Read, Update, Delete tasks
- **Real-time Updates** - UI updates instantly without page refresh
- **Search Tasks** - Search by title or description
- **Filter by Status** - Filter tasks by Pending or Completed
- **Sort by Date** - Sort tasks by newest or oldest first
- **Task Counters** - Total, Pending, and Completed task counts
- **Form Validation** - Both frontend (Ant Design) and backend (express-validator)
- **Delete Confirmation** - Confirmation modal before deleting
- **Toast Notifications** - Success/error notifications for all operations
- **Responsive Design** - Works on mobile, tablet, and desktop
- **Loading States** - Spinner during API calls
- **Empty States** - Beautiful empty state when no tasks exist
- **Error Handling** - Comprehensive API error handling with proper status codes

---

## 🛠️ Technologies

### Frontend
| Technology | Purpose |
|---|---|
| React.js 18 | UI Library |
| Vite 6 | Build Tool & Dev Server |
| React Router 7 | Client-side Routing |
| Axios | HTTP Client |
| Ant Design 5 | UI Component Library |
| React Icons | Icon Library |

### Backend
| Technology | Purpose |
|---|---|
| Node.js | Runtime Environment |
| Express.js 4 | Web Framework |
| MongoDB Atlas | Cloud Database |
| Mongoose 8 | MongoDB ODM |
| express-validator | Request Validation |
| dotenv | Environment Variables |
| cors | Cross-Origin Resource Sharing |
| nodemon | Development Auto-restart |

---

## 📁 Folder Structure

```
task-tracker/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                 # MongoDB connection
│   │   ├── controllers/
│   │   │   └── taskController.js     # CRUD logic
│   │   ├── middleware/
│   │   │   ├── errorHandler.js       # Global error handler
│   │   │   └── validate.js           # Validation middleware
│   │   ├── models/
│   │   │   └── Task.js               # Mongoose Task schema
│   │   ├── routes/
│   │   │   └── taskRoutes.js         # API routes
│   │   ├── utils/
│   │   │   ├── ApiError.js           # Custom error class
│   │   │   ├── ApiResponse.js        # Standardized responses
│   │   │   └── catchAsync.js         # Async error wrapper
│   │   ├── validators/
│   │   │   └── taskValidator.js      # express-validator rules
│   │   ├── app.js                    # Express app setup
│   │   └── server.js                 # Entry point
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── taskApi.js            # Axios API functions
│   │   ├── components/
│   │   │   ├── DashboardHeader.jsx   # Stats cards header
│   │   │   ├── EditModal.jsx         # Edit task modal
│   │   │   ├── EmptyState.jsx        # Empty state display
│   │   │   ├── Navbar.jsx            # Navigation bar
│   │   │   ├── StatusBadge.jsx       # Status indicator
│   │   │   ├── TaskCard.jsx          # Individual task card
│   │   │   ├── TaskForm.jsx          # Create/edit form
│   │   │   └── TaskList.jsx          # Task list container
│   │   ├── pages/
│   │   │   └── Dashboard.jsx         # Main dashboard page
│   │   ├── App.jsx                   # Root component
│   │   ├── index.css                 # Global styles
│   │   └── main.jsx                  # Entry point
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher
- **MongoDB Atlas** account (free tier works)
- **Git** installed

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/task-tracker.git
cd task-tracker
```

### 2. Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env and add your MongoDB URI
# PORT=5000
# MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/task-tracker?retryWrites=true&w=majority
```

### 3. Frontend Setup

```bash
# Navigate to frontend (from project root)
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env (default is fine for local development)
# VITE_API_URL=http://localhost:5000/api
```

### 4. Running Locally

**Terminal 1 - Start Backend:**
```bash
cd backend
npm run dev
```
Server starts at `http://localhost:5000`

**Terminal 2 - Start Frontend:**
```bash
cd frontend
npm run dev
```
Frontend starts at `http://localhost:3000`

---

## 🌐 Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Example |
|---|---|---|
| `PORT` | Server port | `5000` |
| `MONGODB_URI` | MongoDB Atlas connection string | `mongodb+srv://user:pass@cluster.mongodb.net/task-tracker` |

### Frontend (`frontend/.env`)

| Variable | Description | Example |
|---|---|---|
| `VITE_API_URL` | Backend API base URL | `http://localhost:5000/api` |

---

## 📡 REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/tasks` | Get all tasks (supports search, filter, sort) |
| `GET` | `/api/tasks/:id` | Get a single task by ID |
| `POST` | `/api/tasks` | Create a new task |
| `PUT` | `/api/tasks/:id` | Update an existing task |
| `DELETE` | `/api/tasks/:id` | Delete a task |
| `GET` | `/api/health` | Health check endpoint |

### Query Parameters for GET /api/tasks

| Parameter | Type | Description |
|---|---|---|
| `search` | String | Search in title and description |
| `status` | String | Filter by status (`Pending` or `Completed`) |
| `sortBy` | String | Sort field (default: `createdAt`) |
| `order` | String | Sort order: `asc` or `desc` (default: `desc`) |

### Request Body for POST/PUT

```json
{
  "title": "Complete project documentation",
  "description": "Write comprehensive README and API docs",
  "status": "Pending"
}
```

### Response Format

```json
{
  "success": true,
  "status": 200,
  "message": "Tasks retrieved successfully",
  "data": {
    "tasks": [...],
    "count": {
      "total": 10,
      "pending": 6,
      "completed": 4
    }
  }
}
```

---

## 🗃️ MongoDB Atlas Configuration

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free account or sign in
3. Click **"Build a Database"** → Select **Free Shared** cluster
4. Choose your cloud provider and region
5. Click **"Create Cluster"**
6. Go to **"Database Access"** → Add a database user with password
7. Go to **"Network Access"** → Click **"Allow Access from Anywhere"** (or add your IP)
8. Go to **"Database"** → Click **"Connect"** → Choose **"Connect your application"**
9. Copy the connection string
10. Replace `<username>`, `<password>`, and database name in your `.env`:
    ```
    MONGODB_URI=mongodb+srv://myuser:mypassword@cluster0.abc123.mongodb.net/task-tracker?retryWrites=true&w=majority
    ```

---

## 🚢 Deployment

### Backend → Render

1. Push your code to GitHub
2. Go to [Render](https://render.com) and sign up/login
3. Click **"New"** → **"Web Service"**
4. Connect your GitHub repository
5. Configure:
   - **Name**: `task-tracker-api`
   - **Region**: Choose closest to your users
   - **Branch**: `main`
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
6. Add **Environment Variables**:
   - `PORT` = `5000`
   - `MONGODB_URI` = `your-mongodb-atlas-uri`
   - `NODE_ENV` = `production`
7. Click **"Create Web Service"**
8. Copy the deployed URL (e.g., `https://task-tracker-api.onrender.com`)

### Frontend → Vercel

1. Go to [Vercel](https://vercel.com) and sign up/login
2. Click **"Add New"** → **"Project"**
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Add **Environment Variables**:
   - `VITE_API_URL` = `https://task-tracker-api.onrender.com/api`
6. Click **"Deploy"**

---

## 📦 NPM Commands

### Backend

| Command | Description |
|---|---|
| `npm install` | Install dependencies |
| `npm start` | Start production server |
| `npm run dev` | Start development server with nodemon |

### Frontend

| Command | Description |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

---

## 🔀 Git Commands

```bash
# Initialize repository
git init

# Add all files
git add .

# Initial commit
git commit -m "feat: initial commit - Task Tracker MERN Stack"

# Add remote origin
git remote add origin https://github.com/your-username/task-tracker.git

# Push to main branch
git branch -M main
git push -u origin main
```

---

## 🐛 Common Bug Fixes

### 1. MongoDB Connection Error
**Error**: `MongoServerError: bad auth`
**Fix**: Double-check your `MONGODB_URI` credentials. Make sure the password doesn't contain special characters that need URL encoding.

### 2. CORS Error
**Error**: `Access to XMLHttpRequest blocked by CORS policy`
**Fix**: Ensure the backend `cors` middleware is configured correctly. The default config allows all origins (`*`).

### 3. Frontend Can't Connect to Backend
**Error**: `Network Error` or `ERR_CONNECTION_REFUSED`
**Fix**:
- Make sure the backend is running on port 5000
- Check `VITE_API_URL` in `frontend/.env` is set to `http://localhost:5000/api`
- Restart the frontend dev server after changing `.env`

### 4. Vite Port Already in Use
**Error**: `Port 3000 is already in use`
**Fix**: Kill the process using port 3000 or change the port in `vite.config.js`

### 5. Node Modules Issues
**Fix**: Delete `node_modules` and `package-lock.json`, then run `npm install` again:
```bash
rm -rf node_modules package-lock.json
npm install
```

### 6. MongoDB Atlas Network Access
**Error**: `MongoServerError: connection timed out`
**Fix**: Go to MongoDB Atlas → Network Access → Add `0.0.0.0/0` to allow all IPs (for development).

### 7. Render Free Tier Spin Down
**Issue**: Backend takes ~30 seconds to respond after inactivity
**Fix**: This is normal for Render free tier. The service spins down after 15 minutes of inactivity and spins back up on the next request.

---

## 📋 Task Schema

```javascript
{
  title: {
    type: String,
    required: true,
    minlength: 3,
    maxlength: 100
  },
  description: {
    type: String,
    maxlength: 500,
    default: ''
  },
  status: {
    type: String,
    enum: ['Pending', 'Completed'],
    default: 'Pending'
  },
  createdAt: Date,  // Auto-generated
  updatedAt: Date   // Auto-generated
}
```

---

## 📄 License

This project is licensed under the MIT License.

---

## 👤 Author

Built as a Full Stack Developer Internship Assignment.

---

**⭐ If you found this project helpful, please give it a star!**
=======

