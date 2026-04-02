import { useEffect } from "react";
import AddExpenseScreen from "./src/screens/AddExpenseScreen";
import { initializeDatabase } from "./src/db/database";

export default function App() {
  useEffect(() => {
    initializeDatabase();
  }, []);

  return <AddExpenseScreen />;
}