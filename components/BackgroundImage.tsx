import React from "react";
import { ImageBackground, StyleSheet, ImageSourcePropType } from "react-native";

type Props = {
  source: ImageSourcePropType;
};

const BackgroundImage: React.FC<Props> = ({ source }) => {
  return (
    <ImageBackground source={source} style={styles.background} resizeMode="cover" />
  );
};

export default BackgroundImage;

const styles = StyleSheet.create({
  background: {
    flex: 1,
    ...StyleSheet.absoluteFillObject,
  },
});
