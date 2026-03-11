# ✦ TaskPortal — MERN Stack Task Management App

## 📋 Project Prompt

Build a Task Management Portal using the MERN stack with the following requirements using this promt.

**Tech Stack:**
- Frontend: React (using Vite)
- Backend: Next.js API routes
- Database: MongoDB with Mongoose
- Authentication: JWT based authentication

**Application Requirements:**

1. **User Authentication**
   - Implement user registration and login.
   - Store user data in MongoDB.
   - Passwords should be hashed using bcrypt.
   - After login, generate a JWT token.
   - Store the token in the frontend (localStorage) and send it in API requests.

2. **Task Model** — Create a MongoDB schema for tasks with the following fields:
   - Title (required)
   - Description (optional)
   - Status (Pending or Completed, default should be Pending)
   - CreatedAt (auto-generated date)
   - UserId (reference to the user who created the task)

3. **Add Task** — Create an API endpoint that allows authenticated users to create a task. The frontend should provide a form where the user can:
   - Enter title
   - Enter description
   - Submit the task. After submission, the task should be saved in MongoDB.

4. **View Tasks** — Create an API endpoint to fetch tasks for the logged-in user. Display tasks in a list on the frontend with:
   - Title
   - Description
   - Status
   - Created Date

5. **Toggle Task Status** — Add functionality to mark a task as Completed or Pending. Create an API endpoint that updates the task status when the user clicks a button.

6. **Filtering** — Add filtering options in the frontend:
   - Show All Tasks
   - Show Pending Tasks
   - Show Completed Tasks

7. **UI** — Create simple React components:
   - Login/Register page
   - Task dashboard page
   - Add Task form
   - Task list component
   - Filter buttons

8. **State Management** — Use React hooks (useState and useEffect) to manage tasks and UI state.

9. **API Design** — Provide the following API routes:
   - POST /api/auth/register
   - POST /api/auth/login
   - POST /api/tasks
   - GET /api/tasks
   - PUT /api/tasks/:id (toggle task status)

10. **Project Structure** — Use separate folders for:
    - models
    - API routes
    - database connection
    - React components

Also explain the code clearly and keep the implementation simple and readable.

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite 5 |
| Backend | Next.js 14 (API Routes) |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| Styling | Plain CSS with CSS Variables |

---

## 📁 Project Structure
```
task-portal/
├── backend/
│   ├── lib/
│   │   ├── db.js                  # MongoDB cached connection
│   │   └── auth.js                # JWT sign / verify / requireAuth
│   ├── models/
│   │   ├── User.js                # User schema (bcrypt pre-save hook)
│   │   └── Task.js                # Task schema
│   ├── pages/api/
│   │   ├── auth/
│   │   │   ├── register.js        # POST /api/auth/register
│   │   │   └── login.js           # POST /api/auth/login
│   │   └── tasks/
│   │       ├── index.js           # GET + POST /api/tasks
│   │       └── [id].js            # PUT /api/tasks/:id (toggle status)
│   ├── next.config.js             # CORS headers
│   └── .env.local                 # Environment variables
└── frontend/
    └── src/
        ├── utils/api.js           # All fetch() calls centralised
        ├── hooks/
        │   ├── useAuth.js         # Auth state + login/register/logout
        │   └── useTasks.js        # Task state + optimistic updates
        ├── pages/
        │   ├── AuthPage.jsx       # Login / Register page
        │   └── Dashboard.jsx      # Main task dashboard
        ├── components/
        │   ├── AddTaskForm.jsx    # Create task form
        │   ├── TaskList.jsx       # Task list with status toggle
        │   └── FilterBar.jsx      # All / Pending / Completed filter
        ├── App.jsx                # Root component
        ├── main.jsx               # React entry point
        └── styles.css             # Global styles
```

---

## ⚙️ Prerequisites

- Node.js 18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/atlas) — free)
- Two terminal windows

---

## 🚀 Setup & Installation

### 1. Clone or download the project
```bash
git clone <your-repo-url>
cd task-portal
```

---

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env.local` file inside the `backend` folder:
```
MONGODB_URI=mongodb://localhost:27017/task-portal
JWT_SECRET=super-secret-jwt-key-change-in-production
```

> **Using MongoDB Atlas?** Replace `MONGODB_URI` with your Atlas connection string:
> ```
> MONGODB_URI=mongodb+srv://user:password@cluster0.xxxxx.mongodb.net/task-portal
> ```

Start the backend server:
```bash
npm run dev -- -p 5000
```

Backend runs on **http://localhost:5000**

---

### 3. Frontend Setup

Open a new terminal:
```bash
cd frontend
npm install
npm run dev
```

Frontend runs on **http://localhost:5173**

---

## 🌐 API Routes

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| POST | `/api/auth/register` | No | Register new user |
| POST | `/api/auth/login` | No | Login, returns JWT |
| GET | `/api/tasks` | Yes | Get all tasks for logged-in user |
| POST | `/api/tasks` | Yes | Create a new task |
| PUT | `/api/tasks/:id` | Yes | Toggle task Pending ↔ Completed |

All protected routes require this header:
```
Authorization: Bearer <your-jwt-token>
```

---

## ✨ Features

- ✅ User registration and login with JWT
- ✅ Passwords hashed with bcrypt (never stored in plain text)
- ✅ Create tasks with title and description
- ✅ View all tasks sorted by newest first
- ✅ Toggle task status between Pending and Completed
- ✅ Filter tasks — All / Pending / Completed
- ✅ Live task stats (Total, Pending, Completed)
- ✅ Optimistic UI updates for instant feedback
- ✅ Session persistence (token stored in localStorage)
- ✅ Responsive design

---

## 🔒 Security

- Passwords are hashed using **bcrypt** with cost factor 10
- JWTs expire after **7 days**
- Task routes verify **userId from the token** — users can only access their own tasks
- Generic error messages on login prevent email enumeration

---

## 🐛 Common Errors & Fixes

| Error | Fix |
|---|---|
| `500 Internal Server Error` on `/api/tasks` | MongoDB is not running. Start MongoDB or use Atlas. |
| `401 Unauthorized` | Token missing or expired. Log out and log back in. |
| `CORS error` in browser | Make sure Vite dev server is running (port 5173) and backend is on port 5000. |
| `Missing script: "dev"` | Run `npm create vite@latest . -- --template react` to reinitialise. |
| `Cannot find module` errors | Run `npm install` inside both `backend/` and `frontend/` folders. |

---

## 📦 Dependencies

### Backend
```
next, mongoose, bcryptjs, jsonwebtoken
```

### Frontend
```
react, react-dom, vite, @vitejs/plugin-react
```

---

## 📝 Environment Variables

| Variable | Description | Example |
|---|---|---|
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/task-portal` |
| `JWT_SECRET` | Secret key for signing JWTs | `my-super-secret-key` |

---

## 🏗 Building for Production
```bash
# Backend
cd backend
npm run build
npm start

# Frontend
cd frontend
npm run build
npm run preview
```

---

## 📄 License

MIT — free to use and modify.
