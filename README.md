# FinWise AI – Smart Financial Literacy & Budget Planner

FinWise AI is a full-stack personal finance education, budgeting, and expense-tracking platform built for students, employees, families, and beginners.

---

## Tech Stack

- **Frontend:** React.js (Vite), Tailwind CSS, Framer Motion, Lucide React, Recharts, Axios, React Hot Toast
- **Backend:** Node.js, Express.js, Helmet, CORS, Express Rate Limit
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT + `bcryptjs` password hashing
- **AI Assistant:** Configurable external AI API with a built-in rule-based educational fallback

---

## Project Folder Structure

```text
Finwise/
├── package.json
├── .gitignore
├── README.md
├── backend/
│   ├── package.json
│   ├── .env.example
│   ├── server.js
│   ├── config/db.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Transaction.js
│   │   ├── Budget.js
│   │   ├── SavingsGoal.js
│   │   ├── LearningModule.js
│   │   ├── QuizProgress.js
│   │   ├── Notification.js
│   │   └── FinancialHealthHistory.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── transactionController.js
│   │   ├── budgetController.js
│   │   ├── goalController.js
│   │   ├── dashboardController.js
│   │   ├── aiController.js
│   │   ├── learningController.js
│   │   └── notificationController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── transactionRoutes.js
│   │   ├── budgetRoutes.js
│   │   ├── goalRoutes.js
│   │   ├── dashboardRoutes.js
│   │   ├── aiRoutes.js
│   │   ├── learningRoutes.js
│   │   └── notificationRoutes.js
│   ├── utils/
│   │   ├── seedModules.js
│   │   ├── healthScore.js
│   │   ├── notificationEngine.js
│   │   └── aiFallback.js
│   └── tests/api.test.js
└── frontend/
    ├── package.json
    ├── .env.example
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── context/
        │   ├── AuthContext.jsx
        │   └── ThemeContext.jsx
        ├── services/api.js
        ├── utils/
        │   ├── currency.js
        │   └── calculations.js
        ├── components/
        │   ├── common/
        │   ├── landing/
        │   └── layout/
        └── pages/
            ├── LandingPage.jsx
            ├── LoginPage.jsx
            ├── RegisterPage.jsx
            ├── PrivacyPolicyPage.jsx
            ├── DashboardPage.jsx
            ├── TransactionsPage.jsx
            ├── BudgetPlannerPage.jsx
            ├── GoalsPage.jsx
            ├── CalculatorsPage.jsx
            ├── LearningHubPage.jsx
            ├── AssistantPage.jsx
            ├── NotificationsPage.jsx
            └── SettingsPage.jsx
```

---

## Installation & Local Setup

### Prerequisites
- Node.js v18+ and npm
- MongoDB (local `mongod` or MongoDB Atlas connection string)

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```
Edit `backend/.env` with your `MONGO_URI` and a strong `JWT_SECRET`.  
*(Optional)* Add `AI_API_KEY` to enable an external OpenAI-compatible model; otherwise, the built-in rule-based FinWise Assistant works automatically.

Start the backend:
```bash
npm run dev
```
The API runs on `http://localhost:5000` and automatically seeds the 10 Financial Literacy modules on startup.

### 2. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
The React app runs on `http://localhost:5173`.

---

## Testing Instructions

Run backend unit tests (Node built-in test runner):
```bash
cd backend
npm test
```

Build frontend for production verification:
```bash
cd frontend
npm run build
```

---

## Deployment Instructions

1. **Database:** Provision a MongoDB Atlas cluster and copy the connection URI.
2. **Backend (Render / Railway / Fly.io):**
   - Root directory: `backend`
   - Build command: `npm install`
   - Start command: `npm start`
   - Set environment variables: `PORT`, `NODE_ENV=production`, `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (your deployed frontend URL), and optionally `AI_API_KEY`, `AI_MODEL`, `AI_API_URL`.
3. **Frontend (Vercel / Netlify):**
   - Root directory: `frontend`
   - Build command: `npm run build`
   - Output directory: `dist`
   - Set environment variable: `VITE_API_URL=https://your-backend-domain.com/api`

---

## Security & Privacy Notes
- Passwords are hashed with `bcryptjs` (12 salt rounds).
- All private API routes enforce JWT verification and scope queries to `req.user._id`.
- FinWise AI never connects to bank accounts or asks for bank passwords, OTPs, or PINs.
- User financial summaries are only shared with the AI assistant when explicit consent is enabled.
