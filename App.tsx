import React from "react";
import { StyleSheet, View, StatusBar, ScrollView, Image, Text } from "react-native";
import BackgroundImage from "./components/BackgroundImage";
import SearchBar from "./components/SearchBar";
import FloatingButton from "./components/FloatingButton";
import BottomCard from "./components/BottomCard";
import BottomNavBar from "./components/BottomNavBar";

import { CATEGORY_BUTTON_ITEMS } from "./data/CategoryButton-item";

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <BackgroundImage source={require("./assets/mapImage.png")} />

      {/* Elementos sobre el fondo */}
      <View style={styles.topContainer}>
        <SearchBar placeholder="Search here" />
<ScrollView horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.ScrollViewcontainer}
      contentContainerStyle={{ paddingVertical: 8 }}>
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
      </View>
      <FloatingButton/>
      <BottomCard title="Latest in Guamasa" />
      <BottomNavBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  ScrollViewcontainer: { flex: 1, backgroundColor: "none" },
  topContainer: {
    position: "absolute",
    top: 12,
    left: 12,
    right: 12,
  },
  categoryContainer: { marginTop: 10 },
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
    alignItems:"center",
    flexDirection: "row"
  },
  chipText: { fontSize: 14, fontWeight: "600" },
  image:{
    height: 20,
    width: 20,
    marginRight:5
  },
});
