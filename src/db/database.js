import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('expenses.db');


// ✅ 1. Initialize DB
export const initializeDatabase = () => {
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS expenses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        amount REAL,
        category TEXT,
        subcategory TEXT,
        note TEXT,
        date TEXT
      );`
    );
  });
};


// ✅ 2. Insert Expense (ADD THIS HERE)
export const insertExpense = (expense) => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        `INSERT INTO expenses (amount, category, subcategory, note, date)
         VALUES (?, ?, ?, ?, ?);`,
        [
          expense.amount,
          expense.category,
          expense.subcategory,
          expense.note,
          expense.date
        ],
        (_, result) => resolve(result),
        (_, error) => reject(error)
      );
    });
  });
};


// ✅ 3. Fetch Expenses (you’ll need next)
export const fetchExpenses = () => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        `SELECT * FROM expenses ORDER BY date DESC;`,
        [],
        (_, result) => resolve(result.rows._array),
        (_, error) => reject(error)
      );
    });
  });
};