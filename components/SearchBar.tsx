import React from "react";
import { View, TextInput, StyleSheet, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

type Props = {
  placeholder?: string;
};

const SearchBar: React.FC<Props> = ({ placeholder = "Search" }) => {
  return (
    <View style={styles.wrapper}>
      <MaterialIcons name="search" size={24} color="#555" />
      <TextInput
        placeholder={placeholder}
        style={styles.input}
        placeholderTextColor="#777"
      />
      <TouchableOpacity style={styles.avatar}>
        <MaterialIcons name="account-circle" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 30,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  input: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
  },
  avatar: {
    backgroundColor: "#9aa",
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
});
