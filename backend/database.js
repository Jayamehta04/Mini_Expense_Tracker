const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database at:', dbPath);
    initializeDatabase();
  }
});

function initializeDatabase() {
  db.serialize(() => {
    // Create expenses table
    db.run(`
      CREATE TABLE IF NOT EXISTS expenses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        amount REAL NOT NULL,
        category TEXT NOT NULL,
        date TEXT NOT NULL,
        note TEXT
      )
    `, (err) => {
      if (err) {
        console.error('Error creating expenses table:', err.message);
      } else {
        console.log('Expenses table ready.');
      }
    });

    // Create budgets table
    db.run(`
      CREATE TABLE IF NOT EXISTS budgets (
        category TEXT PRIMARY KEY,
        limit_amount REAL NOT NULL
      )
    `, (err) => {
      if (err) {
        console.error('Error creating budgets table:', err.message);
      } else {
        console.log('Budgets table ready.');
        // Seed some default budgets if the table is empty
        db.get('SELECT COUNT(*) as count FROM budgets', (err, row) => {
          if (!err && row.count === 0) {
            const defaultBudgets = [
              { category: 'Food', limit_amount: 5000 },
              { category: 'Transport', limit_amount: 2000 },
              { category: 'Bills', limit_amount: 10000 },
              { category: 'Entertainment', limit_amount: 3000 },
              { category: 'Other', limit_amount: 2500 }
            ];
            const stmt = db.prepare('INSERT INTO budgets (category, limit_amount) VALUES (?, ?)');
            defaultBudgets.forEach(b => {
              stmt.run(b.category, b.limit_amount);
            });
            stmt.finalize();
            console.log('Default budgets seeded.');
          }
        });
      }
    });
  });
}

module.exports = db;
