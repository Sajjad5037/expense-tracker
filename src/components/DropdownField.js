import { View, Text, TouchableOpacity } from "react-native";
import { useState } from "react";

export default function DropdownField({ label, value, options, onSelect }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <View style={{ marginBottom: 15 }}>
      <Text style={{ marginBottom: 5 }}>{label}</Text>

      {/* Selected Value */}
      <TouchableOpacity
        onPress={() => setIsOpen(!isOpen)}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 12,
          borderRadius: 10,
          backgroundColor: "#fff",
        }}
      >
        <Text>{value}</Text>
      </TouchableOpacity>

      {/* Dropdown Options */}
      {isOpen && (
        <View
          style={{
            borderWidth: 1,
            borderColor: "#ccc",
            borderRadius: 10,
            marginTop: 5,
            backgroundColor: "#fff",
          }}
        >
          {options.map((item, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => {
                onSelect(item);
                setIsOpen(false);
              }}
              style={{
                padding: 10,
                borderBottomWidth: index !== options.length - 1 ? 1 : 0,
                borderColor: "#eee",
              }}
            >
              <Text>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}