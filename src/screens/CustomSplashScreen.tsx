import { Image, StyleSheet, View } from "react-native";
import React from "react";
import { COLORS } from "@/theme";
import AppIcon from "@/components/AppIcon";

const CustomSplashScreen: React.FC = () => {
  return (
    <View style={styles.splashContainer}>
      <Image source={require("@/logo/icon.png")} style={styles.centerImage} />
      <AppIcon
        name={"piCode"}
        size={70}
        fill={COLORS.lightSky}
        stroke={COLORS.gray}
        strokeWidth={3}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: COLORS.background,
    paddingVertical: 40,
  },
  centerImage: {
    width: 200,
    height: 200,
    resizeMode: "contain",
    marginTop: "50%",
  },
  footerImage: {
    width: 100,
    height: 50,
    resizeMode: "contain",
  },
  mainContainer: {
    flex: 1,
    backgroundColor: "#f0f0f0",
  },
});
export default CustomSplashScreen;
