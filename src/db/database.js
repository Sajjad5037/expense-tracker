import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('expenses.db');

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