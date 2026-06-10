# Mini Expense Tracker

A sleek, premium, and fully featured full-stack dashboard application to manage personal finance, track monthly category budgets, analyze spending visually, and export reports.

## Features

- **Dashboard Metrics**: Quick summary cards displaying **Total Spent This Month**, **Highest Single Expense** (with category & date details), and **Global Budget Progress** tracking.
- **Add Expense**: Validation-guarded form (amounts > 0, required category, no future dates allowed) with toast success notifications.
- **View Expenses**: Responsive tabular list with currency formatted in Indian Rupees (₹) using `Intl.NumberFormat`.
- **Edit & Delete**: Inline editing form filling and interactive deletion modal ensuring user confirmations before wiping records.
- **Instant Filtering**: Instantly filter expenses by category or date range (This Month, Last Month, Custom Date Range).
- **Spending Charts**: Responsive interactive Pie and Bar charts powered by **Recharts**, with a custom dark-theme tooltip and auto-updating logic.
- **Monthly Category Budgets**: Live progress bars showing percentage limits used per category (Food, Transport, Bills, Entertainment, Other), with warning states when a budget is exceeded. Includes inline editing of budget limits.
- **CSV Export**: Instantly export the active filtered expense list as a structured CSV report using **PapaParse**.
- **Persistence**: Powered by a local **SQLite** database server ensuring all records, categories, and budgets persist across page reloads and server restarts.

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, Recharts, PapaParse, Lucide React
- **Backend**: Node.js, Express.js
- **Database**: SQLite3

---

## Folder Structure

```text
MiniExpenseTracker/
├── backend/
│   ├── database.js          # Database connection, schemas, and seeding
│   ├── database.sqlite      # SQLite database file (created on runtime)
│   ├── package.json         # Node/Express dependencies
│   └── server.js            # Express REST API routes and business logic
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── BudgetManager.jsx  # Category limits progress & updates
│   │   │   ├── ExpenseForm.jsx    # Add/Edit validation form
│   │   │   ├── ExpenseTable.jsx   # List, filtering, CSV export, delete confirmation
│   │   │   ├── Toast.jsx          # Notification alerts banner
│   │   │   └── VisualCharts.jsx   # Recharts visualization
│   │   ├── services/
│   │   │   └── api.js             # API wrapper functions
│   │   ├── App.jsx                # Main layout and coordinator
│   │   ├── index.css              # Custom font and tailwind setup
│   │   └── main.jsx               # Entry point
│   ├── index.html                 # App metadata & index shell
│   ├── package.json               # Frontend dependencies
│   └── vite.config.js             # Vite configurations with Tailwind CSS plugin
├── package.json                   # Root package manager and dev runner scripts
└── README.md                      # Instructions and details
```

---

## Setup & Running

Follow these simple steps to run the application locally. Make sure you have [Node.js](https://nodejs.org) installed on your system.

### 1. Install Dependencies

Install all root, backend, and frontend dependencies with a single command from the project root directory:

```bash
npm run install:all
```

*Note: This executes `npm install` at the root, and then runs backend and frontend installations sequentially.*

### 2. Start the Application

Start both the backend server and frontend Vite development server concurrently:

```bash
npm run dev
```

- **Frontend**: Runs on `http://localhost:5173` (or the next available port shown in your terminal)
- **Backend API**: Runs on `http://localhost:5000`

---

## REST API Endpoints

- `GET /expenses` - Retrieve all expenses (sorted by newest first)
- `POST /expenses` - Add a new expense (with server-side validation)
- `PUT /expenses/:id` - Update an expense by ID
- `DELETE /expenses/:id` - Delete an expense by ID
- `GET /budgets` - Fetch current budget limits for categories
- `POST /budgets` - Set or update budget limit for a category
- `GET /summary` - Fetch dashboard metrics (total spent this month, category totals, highest expense)
