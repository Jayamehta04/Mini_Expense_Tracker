# 💼 Mini Expense Tracker

A sleek, premium, and recruiter-friendly Full-Stack Personal Finance Dashboard. Built using **React (Vite)**, **Tailwind CSS**, **Node.js/Express**, and **SQLite3**, it allows users to track daily transactions, monitor category budget caps in real-time, view interactive charts, and export formatted spreadsheets.

---

## 🚀 Live Demo & Screenshots

*   **Live Demo (Frontend)**: `https://mini-expense-tracker-neon.vercel.app/`
*   **API Server (Backend)**: `https://mini-expense-tracker-rngv.onrender.com`

### Application Interface Preview

┌────────────────────────────────────────────────────────────────────────┐
│  MiniExpenseTracker                                    ● Connected     │
├────────────────────────────────────────────────────────────────────────┤
│  Spent This Month        Highest Single Expense     Total Budget Prog. │
│  ₹18,200.00              ₹8,000.00 (Bills)          62% Limit Used     │
├────────────────────────┬────────────────────────┬──────────────────────┤
│  Chart Analysis        │  Expense History       │  Add Expense         │
│  [Pie & Bar Charts]    │  [Filter by Category]  │  [Validated Form]    │
│                        │  [Filter by Date]      ├──────────────────────┤
│                        │  [CSV Export Button]   │  Category Budgets    │
│                        │  [Edit & Delete]       │  [Food: 40% Spent]   │
└────────────────────────┴────────────────────────┴──────────────────────┘
## Screenshots

<img width="1880" height="927" alt="image" src="https://github.com/user-attachments/assets/789241e1-a9ff-4071-85c2-987e56136561" />
<img width="1841" height="885" alt="image" src="https://github.com/user-attachments/assets/76f49209-aecc-474d-a5d5-3b3c318e1e37" />
<img width="540" height="1204" alt="WhatsApp Image 2026-06-12 at 9 48 16 PM" src="https://github.com/user-attachments/assets/65b2b360-0163-4916-adbf-3da17d957745" />


## 🌟 Key Features

*   **📊 Interactive Dashboard Metrics**: Summary statistics displaying *Spent This Month*, *Highest Single Expense* (showing amount, category, and date), and a *Global Budget Progress* meter that warns users when they exceed their limits.
*   **📝 Validation-Guarded CRUD Operations**: Full capability to create, read, update, and delete expenses. Data is protected by strict client-side and server-side validation rules.
*   **🔍 Granular History Filtering**: Users can filter transaction tables on-the-fly by category or preset/custom date ranges (*This Month*, *Last Month*, or *Custom Date Pickers*).
*   **📈 Rich Visual Charts**: Dynamic spending breakdowns rendered via **Recharts** using interactive Pie and Bar charts, custom hover tooltips, and color-coded tags.
*   **🛡️ Monthly Budget Caps**: Category-specific budgets (Food, Transport, Bills, Entertainment, Other) with instant visual indicators that transition progress bars to red warning states when over-budget.
*   **📥 CSV Exporting**: Generates structured, downloadable CSV reports of the active filtered transaction list using **PapaParse**.
*   **💾 Database Persistence**: Powered by **SQLite**, ensuring all expenses and customized category budgets persist across page refreshes and server restarts.

---

## 🛠️ Tech Stack

### Frontend
*   **React (v19)**: Component-driven UI framework with optimized Hooks (`useMemo`, `useState`, `useEffect`).
*   **Vite**: Next-generation bundler for near-instant Hot Module Replacement (HMR) and optimized build assets.
*   **Tailwind CSS (v4)**: Modern utility-first styling for layout structure and responsive design.
*   **Recharts (v3)**: SVG-rendered charting library for fluid visualization.
*   **PapaParse**: Client-side CSV parser and generator.
*   **Lucide React**: Clean developer-friendly iconography.

### Backend & Database
*   **Node.js**: Event-driven JavaScript runtime.
*   **Express.js**: Fast, minimalist REST API routing.
*   **SQLite3**: Lightweight, file-based relational database management system.

---

## 💡 Why These Technologies Were Chosen

1.  **React + Vite vs. Standard CRA**: Vite eliminates slow bundler cold starts and compiles application assets extremely quickly. React's state management makes client-side filtering and visual rendering smooth and reactive.
2.  **Tailwind CSS**: Speeds up stylesheet authoring while maintaining utility rules. Its layout utilities ensure the application is responsive on screens of all sizes (desktop, tablet, and mobile).
3.  **Express.js**: The industry standard for lightweight, non-blocking REST APIs. Middleware integration (`cors`, `express.json`) makes request parsing trivial.
4.  **SQLite3 vs. In-memory arrays**: Using a local SQLite file (`database.sqlite`) provides persistent relational storage with a SQL engine without the configuration overhead, credential management, or hosting costs of PostgreSQL/MySQL.

---

## 🏗️ Architecture Overview

The project uses a standard decoupled client-server architecture:

```mermaid
graph TD
    subgraph Frontend [React SPA client]
        A[App.jsx Coordinator] --> B[ExpenseForm Component]
        A --> C[ExpenseTable Component]
        A --> D[BudgetManager Component]
        A --> E[VisualCharts Component]
        F[api.js Client wrapper] -.->|HTTP Requests| A
    end

    subgraph Backend [Express API server]
        G[server.js Server routes] --> H[validateExpense Middleware]
        G --> I[database.js SQLite Setup]
    end

    F <====>|REST APIs / JSON| G
    I <---->|Queries & Upserts| J[(database.sqlite)]
```

---

## 📂 Folder Structure

```text
MiniExpenseTracker/
├── backend/
│   ├── database.js          # Database connection, SQLite schemas, and seeding
│   ├── database.sqlite      # SQLite local database file (created on runtime)
│   ├── package.json         # Node/Express dependencies and dev scripts
│   └── server.js            # Express REST API routes, validation, and business logic
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── BudgetManager.jsx  # Category limits progress & updates
│   │   │   ├── ExpenseForm.jsx    # Add/Edit validation form
│   │   │   ├── ExpenseTable.jsx   # List, filtering, CSV export, delete confirmation
│   │   │   ├── Toast.jsx          # Notification alerts banner
│   │   │   └── VisualCharts.jsx   # Recharts visualization
│   │   ├── services/
│   │   │   └── api.js             # Fetch API service layer
│   │   ├── App.jsx                # Main layout and client-side data coordinator
│   │   ├── index.css              # Custom fonts and tailwind layout
│   │   └── main.jsx               # React entry point
│   ├── index.html                 # App metadata & index shell
│   ├── package.json               # Frontend dependencies and dev scripts
│   └── vite.config.js             # Vite configurations with Tailwind CSS plugin
├── package.json                   # Root package manager and concurrent dev runner scripts
└── README.md                      # Documentation
```

---

## 🔧 Installation & Running Locally

Ensure you have [Node.js](https://nodejs.org) (v18+ recommended) installed.

### 1. Clone the repository
```bash
git clone https://github.com/Jayamehta04/Mini_Expense_Tracker.git
cd Mini_Expense_Tracker
```

### 2. Install all dependencies
You can install root, backend, and frontend dependencies concurrently with a single root command:
```bash
npm run install:all
```

### 3. Running the application
Start both the backend server and frontend development server concurrently:
```bash
npm run dev
```

*   **Frontend Client**: Running on [http://localhost:5173](http://localhost:5173)
*   **Backend Server**: Running on [http://localhost:5000](http://localhost:5000)

---

## 🔌 API Documentation

All requests and responses use `application/json`.

### 1. Expenses Endpoints

#### `GET /expenses`
Retrieves all expenses, sorted by date descending.
*   **Response (`200 OK`)**:
    ```json
    [
      {
        "id": 1,
        "amount": 250.75,
        "category": "Transport",
        "date": "2026-06-10",
        "note": "Uber ride to office"
      }
    ]
    ```

#### `POST /expenses`
Creates a new expense. Runs through validation middleware.
*   **Request Body**:
    ```json
    {
      "amount": 1500,
      "category": "Food",
      "date": "2026-06-10",
      "note": "Weekly groceries"
    }
    ```
*   **Response (`201 Created`)**:
    ```json
    {
      "id": 2,
      "amount": 1500,
      "category": "Food",
      "date": "2026-06-10",
      "note": "Weekly groceries"
    }
    ```

#### `PUT /expenses/:id`
Updates an existing expense by database ID.
*   **Request Body**:
    ```json
    {
      "amount": 1750,
      "category": "Food",
      "date": "2026-06-10",
      "note": "Weekly groceries (revised bill)"
    }
    ```
*   **Response (`200 OK`)**:
    ```json
    {
      "id": 2,
      "amount": 1750,
      "category": "Food",
      "date": "2026-06-10",
      "note": "Weekly groceries (revised bill)"
    }
    ```
*   **Response (`404 Not Found`)**:
    ```json
    { "error": "Expense not found." }
    ```

#### `DELETE /expenses/:id`
Deletes an expense record.
*   **Response (`200 OK`)**:
    ```json
    { "success": true, "message": "Expense deleted successfully." }
    ```

---

### 2. Budgets Endpoints

#### `GET /budgets`
Fetches a key-value object of budget limits configured for each category.
*   **Response (`200 OK`)**:
    ```json
    {
      "Food": 5000,
      "Transport": 2000,
      "Bills": 10000,
      "Entertainment": 3000,
      "Other": 2500
    }
    ```

#### `POST /budgets`
Updates or inserts a budget limit for a category (uses SQL conflict resolution).
*   **Request Body**:
    ```json
    {
      "category": "Food",
      "limit_amount": 6000
    }
    ```
*   **Response (`200 OK`)**:
    ```json
    {
      "category": "Food",
      "limit_amount": 6000
    }
    ```

---

### 3. Summary Statistics Endpoint

#### `GET /summary`
Retrieves pre-calculated database stats for dashboard components.
*   **Response (`200 OK`)**:
    ```json
    {
      "totalThisMonth": 12500,
      "categoryTotals": {
        "Food": 4500,
        "Transport": 1500,
        "Bills": 6000,
        "Entertainment": 500,
        "Other": 0
      },
      "highestExpense": {
        "amount": 6000,
        "category": "Bills",
        "date": "2026-06-05"
      }
    }
    ```

---

## 🗄️ Database Design

The schema is built on SQLite3 and initializes automatically on server start inside [database.js](file:///c:/MiniExpenseTracker/backend/database.js).

### `expenses` Table
Tracks daily transactions.

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | INTEGER | PRIMARY KEY AUTOINCREMENT | Unique identifier |
| `amount` | REAL | NOT NULL | Transaction cost |
| `category` | TEXT | NOT NULL | One of: Food, Transport, Bills, Entertainment, Other |
| `date` | TEXT | NOT NULL | Format: YYYY-MM-DD |
| `note` | TEXT | DEFAULT '' | Description notes |

### `budgets` Table
Tracks spending limit caps.

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `category` | TEXT | PRIMARY KEY | Unique Category Name |
| `limit_amount` | REAL | NOT NULL | Maximum budget limit |

---

## 🔒 Validation Rules

The application enforces strict validations on both the **client-side UI** and **server-side middleware** ([server.js](file:///c:/MiniExpenseTracker/backend/server.js)):

1.  **Amount Validation**:
    *   Must be a positive float number greater than `0`.
    *   *Backend Check:* `parsedAmount = parseFloat(amount); if (isNaN(parsedAmount) || parsedAmount <= 0)` $\rightarrow$ Returns `400 Bad Request`.
2.  **Category Validation**:
    *   Must be non-empty and exist in the array `['Food', 'Transport', 'Bills', 'Entertainment', 'Other']`.
    *   *Backend Check:* Rejects invalid categories with a `400 Bad Request` list message.
3.  **Date Validation**:
    *   Must match the regex `^\d{4}-\d{2}-\d{2}$` (YYYY-MM-DD).
    *   **No Future Dates**: The date cannot be greater than the local server date (`todayStr = new Date().toLocaleDateString('en-CA')`). Rejects future inputs.

---

## 🔑 Key Technical Decisions

*   **Client-Side Dashboard Calculations vs Network Calls**: While the backend provides a working `GET /summary` endpoint, dashboard metrics are calculated dynamically on the client side using `useMemo` on the central `expenses` array state. This approach reduces redundant HTTP requests whenever a user logs, updates, or deletes an expense, making the UI feel instantly responsive.
*   **Upsert Query Pattern for Budgets**: Instead of having separate `SELECT`, `INSERT`, and `UPDATE` checks for budgets, the backend queries use the SQLite conflict resolution pattern:
    ```sql
    INSERT INTO budgets (category, limit_amount) 
    VALUES (?, ?) 
    ON CONFLICT(category) 
    DO UPDATE SET limit_amount = excluded.limit_amount;
    ```
    This guarantees a single transaction and atomic execution, preventing data race conditions.
*   **State Lifting**: Managed the state globally in [App.jsx](file:///c:/MiniExpenseTracker/frontend/src/App.jsx) and distributed data downwards as read-only props, adhering to React's unidirectional data flow model.

---

## ⚔️ Challenges Faced & Solutions

*   **Date Timezone Discrepancies**:
    *   *Challenge*: Using standard `new Date().toISOString()` can cause expenses to record as the previous or next day depending on timezone offsets.
    *   *Solution*: Switched validation logic to format locally using `toLocaleDateString('en-CA')`, which returns a clean `YYYY-MM-DD` string mapped exactly to the local machine timezone.
*   **Deploying SQLite Persistence on Ephemeral Platforms**:
    *   *Challenge*: Server platforms like Render use ephemeral filesystems, wiping database files on restarts.
    *   *Solution*: Configured Render with a persistent storage mount and set the path configuration to look for the sqlite file within the persistent `/data` directory in production, decoupling runtime database files from the app repository.

---

## 🔮 Future Improvements

1.  **User Authentication**: Add JWT-based session tokens and password hashing with bcrypt to enable private user profile ledgers.
2.  **Recurring Expenses**: Allow setting weekly/monthly repeating transactions (e.g., Rent, streaming subscriptions) that log automatically.
3.  **Currency Conversions**: Support multiple currencies via third-party exchange rate API integrations.
4.  **Tailwind Theme Switcher**: Build a true dark/light mode toggle storing user preference in `localStorage`.

---

## ☁️ Deployment Instructions

### 1. Frontend (Vercel)
1.  Connect your GitHub repository to **Vercel**.
2.  Set the **Root Directory** to `frontend`.
3.  Configure the build settings:
    *   **Build Command**: `npm run build`
    *   **Output Directory**: `dist`
4.  Add the environment variable `VITE_API_URL` pointing to your deployed backend URL.

### 2. Backend (Render)
1.  Create a new Web Service on **Render**.
2.  Set the **Root Directory** to `backend`.
3.  Choose runtime **Node**.
4.  **Mount a Disk**: Under the service's "Advanced" configurations, create a Persistent Disk mount at `/data` to store the database file.
5.  Set the path configurations to route SQLite transactions into the persistent mount directory instead of root runtime.

---

## 👤 Author Information

*   **Name**: Jaya Mehta
*   **GitHub**: [@Jayamehta04](https://github.com/Jayamehta04)
*   **LinkedIn**: `https://www.linkedin.com/in/jaya-mehta-419829284/`
*   **Email**: jayamehta04@gmail.com
