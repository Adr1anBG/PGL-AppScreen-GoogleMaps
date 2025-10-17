import React from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";

type Props = {
  title: string;
  subtitle?: string;
};

const BottomCard: React.FC<Props> = ({ title, subtitle }) => {
  return (
    <View style={styles.container}>
      <View style={styles.handle} />
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
};

export default BottomCard;

const width = Dimensions.get("window").width;

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 64,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 16,
    elevation: 10,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 8,
    minHeight: 96,
  },
  handle: {
    width: 48,
    height: 5,
    backgroundColor: "#ddd",
    borderRadius: 3,
    alignSelf: "center",
    marginBottom: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
  },
  subtitle: { fontSize: 14, color: "#666", marginTop: 6 },
});
