import { StyleSheet, Image, Text, View } from "react-native";
import React from "react";
import BackgroundWrapper from "@/components/BackgroundWrapper";
import { SPACING } from "@/theme";
import { getDeviceDetails } from "@/utils/deviceDetails";
import { useTranslation } from "react-i18next";
import imageMap from "@/images";

const NoConnectionScreen = () => {
  const { t, i18n } = useTranslation();
  return (
    <BackgroundWrapper>
      <View style={[styles.gridContainer]}>
        <Image source={imageMap.noConnection} style={styles.image}/>
        <Text style={styles.title}>{t("noConnection")}</Text>
        <Text style={styles.message}>{t("noConnectionMessage")}</Text>
      </View>
    </BackgroundWrapper>
  );
};

const dims = getDeviceDetails().dimensions;
const styles = StyleSheet.create({
  gridContainer: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "center",
    gap: SPACING.m,
    paddingTop: dims.height * 0.15,
  },
  image: {
    width: dims.width * 0.7,
    height: dims.width * 0.7,
    resizeMode: "contain",
    marginBottom: SPACING.s,
  },
  title: {
    fontSize: dims.height * 0.035,
    fontWeight: "bold",
    marginBottom: SPACING.s,
  },
  message: {
    fontSize: dims.height * 0.02,
    textAlign: "center",
    paddingHorizontal: SPACING.m,
  },
});

export default NoConnectionScreen;
