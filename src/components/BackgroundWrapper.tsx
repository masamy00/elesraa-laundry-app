import React from "react";
import { StyleSheet, ImageBackground } from "react-native";
import { COLORS } from "@/theme";
import imageMap from "@/images";

interface Props {
  children?: React.ReactNode;
}

const BackgroundWrapper: React.FC<Props> = ({ children }) => {
  return (
    <ImageBackground
      source={imageMap.background} // change path as needed
      style={styles.background}
      imageStyle={{ opacity: 0.3 }}
      resizeMode="cover"
    >
      {children}
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});

export default BackgroundWrapper;
