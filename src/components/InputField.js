import { View, Text, TextInput } from "react-native";

export default function InputField({ label, value, onChange, keyboardType }) {
  return (
    <View style={{ marginBottom: 15 }}>
      <Text style={{ marginBottom: 5 }}>{label}</Text>

      <TextInput
        value={value}
        onChangeText={onChange}
        keyboardType={keyboardType}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 12,
          borderRadius: 10,
          backgroundColor: "#fff"
        }}
      />
    </View>
  );
}