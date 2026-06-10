const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS
app.use(cors());

// Parse JSON bodies
app.use(express.json());

const VALID_CATEGORIES = ['Food', 'Transport', 'Bills', 'Entertainment', 'Other'];

// Helper for validating expense fields
function validateExpense(req, res, next) {
  const { amount, category, date, note } = req.body;

  // Amount validation
  const parsedAmount = parseFloat(amount);
  if (isNaN(parsedAmount) || parsedAmount <= 0) {
    return res.status(400).json({ error: 'Amount must be a positive number greater than 0.' });
  }

  // Category validation
  if (!category || !VALID_CATEGORIES.includes(category)) {
    return res.status(400).json({ 
      error: `Category is required and must be one of: ${VALID_CATEGORIES.join(', ')}.` 
    });
  }

  // Date validation
  if (!date) {
    return res.status(400).json({ error: 'Date is required.' });
  }

  const datePattern = /^\d{4}-\d{2}-\d{2}$/;
  if (!datePattern.test(date)) {
    return res.status(400).json({ error: 'Date must be in YYYY-MM-DD format.' });
  }

  // Check if date is in the future (relative to local server time)
  const todayStr = new Date().toLocaleDateString('en-CA'); // Get YYYY-MM-DD in local time zone
  if (date > todayStr) {
    return res.status(400).json({ error: 'Date cannot be in the future.' });
  }

  // Inject normalized values
  req.validatedExpense = {
    amount: parsedAmount,
    category,
    date,
    note: note ? note.trim() : ''
  };
  next();
}

// Root status endpoint
app.get('/', (req, res) => {
  res.json({
    status: 'active',
    message: 'Mini Expense Tracker API is running successfully.',
    endpoints: {
      expenses: '/expenses',
      budgets: '/budgets',
      summary: '/summary'
    }
  });
});

// GET /expenses - Retrieve all expenses ordered by date desc
app.get('/expenses', (req, res) => {
  const sql = 'SELECT * FROM expenses ORDER BY date DESC, id DESC';
  db.all(sql, [], (err, rows) => {
    if (err) {
      console.error('Database error fetching expenses:', err.message);
      return res.status(500).json({ error: 'Failed to retrieve expenses.' });
    }
    res.json(rows);
  });
});

// POST /expenses - Create a new expense
app.post('/expenses', validateExpense, (req, res) => {
  const { amount, category, date, note } = req.validatedExpense;
  const sql = 'INSERT INTO expenses (amount, category, date, note) VALUES (?, ?, ?, ?)';
  
  db.run(sql, [amount, category, date, note], function(err) {
    if (err) {
      console.error('Database error inserting expense:', err.message);
      return res.status(500).json({ error: 'Failed to save expense.' });
    }
    
    // Return the created expense
    res.status(201).json({
      id: this.lastID,
      amount,
      category,
      date,
      note
    });
  });
});

// PUT /expenses/:id - Update an existing expense
app.put('/expenses/:id', validateExpense, (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ error: 'Invalid expense ID.' });
  }

  const { amount, category, date, note } = req.validatedExpense;
  const sql = 'UPDATE expenses SET amount = ?, category = ?, date = ?, note = ? WHERE id = ?';

  db.run(sql, [amount, category, date, note, id], function(err) {
    if (err) {
      console.error('Database error updating expense:', err.message);
      return res.status(500).json({ error: 'Failed to update expense.' });
    }

    if (this.changes === 0) {
      return res.status(444).json({ error: 'Expense not found.' });
    }

    res.json({
      id,
      amount,
      category,
      date,
      note
    });
  });
});

// DELETE /expenses/:id - Delete an expense
app.delete('/expenses/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ error: 'Invalid expense ID.' });
  }

  const sql = 'DELETE FROM expenses WHERE id = ?';
  db.run(sql, [id], function(err) {
    if (err) {
      console.error('Database error deleting expense:', err.message);
      return res.status(500).json({ error: 'Failed to delete expense.' });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: 'Expense not found.' });
    }

    res.json({ success: true, message: 'Expense deleted successfully.' });
  });
});

// GET /budgets - Retrieve all category budgets
app.get('/budgets', (req, res) => {
  const sql = 'SELECT * FROM budgets';
  db.all(sql, [], (err, rows) => {
    if (err) {
      console.error('Database error fetching budgets:', err.message);
      return res.status(500).json({ error: 'Failed to retrieve budgets.' });
    }
    // Format response as object: { Food: 5000, Transport: 2000, ... }
    const budgetMap = {};
    VALID_CATEGORIES.forEach(cat => {
      budgetMap[cat] = 0; // Default
    });
    rows.forEach(row => {
      budgetMap[row.category] = row.limit_amount;
    });
    res.json(budgetMap);
  });
});

// POST /budgets - Create or update a budget limit
app.post('/budgets', (req, res) => {
  const { category, limit_amount } = req.body;

  if (!category || !VALID_CATEGORIES.includes(category)) {
    return res.status(400).json({ 
      error: `Valid category is required. Must be one of: ${VALID_CATEGORIES.join(', ')}.` 
    });
  }

  const parsedLimit = parseFloat(limit_amount);
  if (isNaN(parsedLimit) || parsedLimit < 0) {
    return res.status(400).json({ error: 'Limit amount must be a non-negative number.' });
  }

  const sql = 'INSERT INTO budgets (category, limit_amount) VALUES (?, ?) ON CONFLICT(category) DO UPDATE SET limit_amount = excluded.limit_amount';
  
  db.run(sql, [category, parsedLimit], function(err) {
    if (err) {
      console.error('Database error setting budget:', err.message);
      return res.status(500).json({ error: 'Failed to set budget.' });
    }
    res.json({ category, limit_amount: parsedLimit });
  });
});

// GET /summary - Calculate summary stats (Total spent this month, total per category, highest expense)
app.get('/summary', (req, res) => {
  const todayStr = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD
  const currentYearMonth = todayStr.substring(0, 7); // YYYY-MM

  // Fetch all expenses to calculate summary stats
  // We can calculate directly in JS to make it robust and easy
  db.all('SELECT * FROM expenses', [], (err, rows) => {
    if (err) {
      console.error('Database error for summary:', err.message);
      return res.status(500).json({ error: 'Failed to calculate summary stats.' });
    }

    let totalThisMonth = 0;
    const categoryTotals = {};
    VALID_CATEGORIES.forEach(cat => {
      categoryTotals[cat] = 0;
    });
    
    let highestExpense = null;

    rows.forEach(row => {
      // 1. Total spent this month (match YYYY-MM)
      if (row.date.startsWith(currentYearMonth)) {
        totalThisMonth += row.amount;
      }

      // 2. Total per category
      if (categoryTotals[row.category] !== undefined) {
        categoryTotals[row.category] += row.amount;
      }

      // 3. Highest single expense
      if (!highestExpense || row.amount > highestExpense.amount) {
        highestExpense = {
          amount: row.amount,
          category: row.category,
          date: row.date
        };
      }
    });

    res.json({
      totalThisMonth,
      categoryTotals,
      highestExpense
    });
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
