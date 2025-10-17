import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const BottomNavBar: React.FC = () => {
  const items = [
    { id: "explore", label: "Explore", icon: "place" },
    { id: "go", label: "Go", icon: "directions" },
    { id: "saved", label: "Saved", icon: "bookmark-border" },
    { id: "contribute", label: "Contribute", icon: "add-circle-outline" },
    { id: "updates", label: "Updates", icon: "notifications-none" },
  ];

  return (
    <View style={styles.container}>
      {items.map(({ id, label, icon }) => (
        <View key={id} style={styles.item}>
          <MaterialIcons name={icon as any} size={26} color="#666" />
          <Text style={styles.label}>{label}</Text>
        </View>
      ))}
    </View>
  );
};

export default BottomNavBar;

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 64,
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 0.5,
    borderTopColor: "#ddd",
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  item: {
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: 12,
    marginTop: 2,
    color: "#666",
  },
});
