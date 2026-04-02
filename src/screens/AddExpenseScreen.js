import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useState } from "react";
import InputField from "../components/InputField";
import DropdownField from "../components/DropdownField";
import { categoryData } from "../utils/categoryData";
import { mockSummaryData } from "../utils/mockSummaryData";
import { insertExpense } from "../db/database";

export default function AddExpenseScreen() {
  const defaultCategory = Object.keys(categoryData)[0];

  const [selectedCategory, setSelectedCategory] = useState(defaultCategory);
  const [selectedSubcategory, setSelectedSubcategory] = useState(
    categoryData[defaultCategory][0]
  );
  const [amountValue, setAmountValue] = useState("");
  const [noteValue, setNoteValue] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [currentMonthDate, setCurrentMonthDate] = useState(new Date());
  const handleAddExpense = async () => {
  try {
    await insertExpense({
      amount: parseFloat(amount),
      category,
      subcategory,
      note,
      date: selectedDate
    });

    alert("Expense saved!");
  } catch (err) {
    console.error(err);
  }
};
  const totalExpenses = mockSummaryData.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const formatMonthYear = (date) =>
    date.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  const formatDate = (date) => date.toLocaleDateString("en-US");

  const handlePreviousDay = () => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() - 1);
    setSelectedDate(d);
  };

  const handleNextDay = () => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + 1);
    setSelectedDate(d);
  };

  const handlePreviousMonth = () => {
    const d = new Date(currentMonthDate);
    d.setMonth(d.getMonth() - 1);
    setCurrentMonthDate(d);
  };

  const handleNextMonth = () => {
    const d = new Date(currentMonthDate);
    d.setMonth(d.getMonth() + 1);
    setCurrentMonthDate(d);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#eef2f5" }}>
      <View style={{ padding: 15 }}>

        {/* HEADER */}
        <Text
          style={{
            fontSize: 18,
            fontWeight: "600",
            marginBottom: 12,
          }}
        >
          {formatMonthYear(currentMonthDate)}
        </Text>

        {/* FORM CARD */}
        <View
          style={{
            backgroundColor: "#fff",
            borderRadius: 18,
            padding: 18,
            shadowColor: "#000",
            shadowOpacity: 0.05,
            shadowRadius: 10,
            elevation: 3,
          }}
        >
          <DropdownField
            label="Main Category"
            value={selectedCategory}
            options={Object.keys(categoryData)}
            onSelect={(value) => {
              setSelectedCategory(value);
              setSelectedSubcategory(categoryData[value][0]);
            }}
          />

          <DropdownField
            label={`Subcategory (${selectedCategory})`}
            value={selectedSubcategory}
            options={categoryData[selectedCategory]}
            onSelect={setSelectedSubcategory}
          />

          <InputField
            label="Amount (PKR)"
            value={amountValue}
            onChange={setAmountValue}
            keyboardType="numeric"
          />

          {/* DATE */}
          <View style={{ marginBottom: 15 }}>
            <Text style={{ marginBottom: 6 }}>Date</Text>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 10,
              }}
            >
              <TouchableOpacity
                onPress={handlePreviousDay}
                style={{
                  backgroundColor: "#e6e9ef",
                  padding: 12,
                  borderRadius: 25,
                }}
              >
                <Text>{"◀"}</Text>
              </TouchableOpacity>

              <View
                style={{
                  flex: 1,
                  borderWidth: 1,
                  borderColor: "#e0e0e0",
                  padding: 14,
                  borderRadius: 12,
                  backgroundColor: "#fafafa",
                }}
              >
                <Text>{formatDate(selectedDate)}</Text>
              </View>

              <TouchableOpacity
                onPress={handleNextDay}
                style={{
                  backgroundColor: "#e6e9ef",
                  padding: 12,
                  borderRadius: 25,
                }}
              >
                <Text>{"▶"}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <InputField
            label="Note (optional)"
            value={noteValue}
            onChange={setNoteValue}
          />

          {/* BUTTON */}
          <TouchableOpacity
            style={{
              backgroundColor: "#2f4f7f",
              paddingVertical: 14,
              borderRadius: 25,
              alignItems: "center",
              marginTop: 10,
            }}
          >
            <Text style={{ color: "#fff", fontWeight: "600" }}>
              ✓ Add Expense
            </Text>
          </TouchableOpacity>
        </View>

        {/* SUMMARY CARD */}
        <View
          style={{
            backgroundColor: "#fff",
            borderRadius: 18,
            padding: 18,
            marginTop: 20,
            shadowColor: "#000",
            shadowOpacity: 0.05,
            shadowRadius: 10,
            elevation: 3,
          }}
        >
          {/* HEADER */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 15,
            }}
          >
            <TouchableOpacity onPress={handlePreviousMonth}>
              <Text style={{ color: "#333" }}>◀ Previous</Text>
            </TouchableOpacity>

            <Text style={{ fontWeight: "600" }}>
              {formatMonthYear(currentMonthDate)}
            </Text>

            <TouchableOpacity onPress={handleNextMonth}>
              <Text style={{ color: "#333" }}>Next ▶</Text>
            </TouchableOpacity>
          </View>

          {/* TOTAL */}
          <Text style={{ textAlign: "center", color: "#888" }}>
            Total Expenses
          </Text>

          <Text
            style={{
              textAlign: "center",
              fontSize: 28,
              color: "#e53935",
              marginVertical: 10,
              fontWeight: "600",
            }}
          >
            {totalExpenses.toLocaleString()}
          </Text>

          {/* LIST */}
          {mockSummaryData.map((item, index) => (
            <View
              key={index}
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                paddingVertical: 10,
                borderBottomWidth: 0.5,
                borderColor: "#eee",
              }}
            >
              <Text>{item.category}</Text>
              <Text style={{ color: "#e53935" }}>
                PKR {item.amount.toLocaleString()}
              </Text>
            </View>
          ))}
        </View>

        {/* FOOTER */}
        <View style={{ alignItems: "center", marginTop: 15 }}>
          <Text style={{ color: "#007bff" }}>
            Export CSV   |   Import CSV
          </Text>
        </View>

      </View>
    </ScrollView>
  );
}