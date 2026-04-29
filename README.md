# 🏃 PulseFit — Advanced Fitness Tracker

A premium, modern, full-stack fitness tracking web app built with React, Node.js, Express, and MongoDB.

---

## 📁 Project Structure

```
pulsefit/
├── package.json              ← Root (runs both server + client)
├── .env.example              ← Copy to .env and fill values
├── .gitignore
│
├── server/                   ← Node.js + Express backend
│   ├── index.js              ← Server entry point
│   ├── config/
│   │   └── db.js             ← MongoDB connection
│   ├── models/
│   │   ├── User.js
│   │   ├── Workout.js
│   │   ├── ActivityLog.js
│   │   └── Goal.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── workoutController.js
│   │   ├── activityController.js
│   │   └── goalController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── workoutRoutes.js
│   │   ├── activityRoutes.js
│   │   └── goalRoutes.js
│   └── middleware/
│       ├── auth.js           ← JWT protect middleware
│       └── errorHandler.js
│
└── client/                   ← React frontend
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── index.js
        ├── App.js
        ├── styles/
        │   └── global.css
        ├── context/
        │   ├── AuthContext.js
        │   └── FitnessContext.js
        ├── utils/
        │   ├── api.js
        │   └── helpers.js
        └── components/
            ├── ui/           ← Reusable UI components
            ├── layout/       ← Sidebar + Layout
            ├── auth/         ← Login + Register
            ├── dashboard/
            ├── workout/
            ├── metrics/
            ├── goals/
            └── profile/
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js >= 18.0.0
- MongoDB (local or Atlas)

### 1. Clone and Install

```bash
# Install all dependencies (root + client)
npm run install-all
```

### 2. Configure Environment

```bash
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
```

### 3. Run in Development

```bash
# Runs both server (port 5000) and React client (port 3000) concurrently
npm run dev
```

### 4. Production Build

```bash
npm run build    # Builds React client
npm start        # Serves API + static build
```

---

## 🔌 API Endpoints

| Method | Endpoint                  | Auth | Description              |
|--------|---------------------------|------|--------------------------|
| POST   | /api/auth/register        | ✗    | Register new user        |
| POST   | /api/auth/login           | ✗    | Login user               |
| GET    | /api/auth/me              | ✓    | Get current user         |
| POST   | /api/auth/logout          | ✓    | Logout                   |
| GET    | /api/users/profile        | ✓    | Get user profile         |
| PUT    | /api/users/profile        | ✓    | Update user profile      |
| PUT    | /api/users/password       | ✓    | Change password          |
| GET    | /api/workouts             | ✓    | Get all workouts         |
| POST   | /api/workouts             | ✓    | Create workout           |
| GET    | /api/workouts/stats       | ✓    | Get workout stats        |
| PUT    | /api/workouts/:id         | ✓    | Update workout           |
| DELETE | /api/workouts/:id         | ✓    | Delete workout           |
| GET    | /api/activity             | ✓    | Get activity logs        |
| GET    | /api/activity/today       | ✓    | Get today's log          |
| PUT    | /api/activity/today       | ✓    | Update today's log       |
| GET    | /api/activity/summary     | ✓    | Weekly summary           |
| GET    | /api/goals                | ✓    | Get all goals            |
| POST   | /api/goals                | ✓    | Create goal              |
| PUT    | /api/goals/:id            | ✓    | Update goal              |
| DELETE | /api/goals/:id            | ✓    | Delete goal              |

---

## 🎨 Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 18, React Router 6, Chart.js  |
| State      | Context API (AuthContext, FitnessContext) |
| Styling    | Custom CSS (CSS Variables)          |
| HTTP       | Axios                               |
| Backend    | Node.js, Express 4                  |
| Auth       | JWT (jsonwebtoken + bcryptjs)       |
| Database   | MongoDB + Mongoose                  |
| Security   | Helmet, CORS, Rate limiting         |

---

## 🌈 Design System

- **Colors**: Aqua (#00D4FF), Green (#00E6A8), Black (#0A0A0A)
- **Fonts**: Syne (headings), DM Sans (body)
- **Theme**: Dark-first with glassmorphism cards
- **Charts**: Chart.js with custom gradients

---

## 📄 License

MIT © PulseFit Team
