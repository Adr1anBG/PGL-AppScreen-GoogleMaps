import React from "react";
import { View, Text, ScrollView, Image, StyleSheet } from "react-native";
import { CATEGORY_BUTTON_ITEMS } from "../data/CategoryButton-item";
import { categoryButton } from "../types/CategoryButton";

export const CategoryButton: React.FC<categoryButton> = () => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}
      contentContainerStyle={{ paddingVertical: 8 }}
    >
      {CATEGORY_BUTTON_ITEMS.map(({ id, label, imageSource }) => (
        <View
          key={id}
          style={styles.chip}
        >
          <Image style = {styles.image}source={imageSource}/>
          <Text style={styles.chipText}>{label}</Text>
        </View>
      ))}
    </ScrollView>
  );
};

export default CategoryButton;

const styles = StyleSheet.create({
  container: { marginTop: 10 },
  chip: {
    backgroundColor: "#fff",
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 10,
    borderRadius: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  chipText: { fontSize: 14, fontWeight: "600" },
  image:{
    height: 10,
    width: 10
  }
});
