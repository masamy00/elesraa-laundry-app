import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  Image,
  Linking,
  Alert,
} from "react-native";
import React from "react";
import globalStyles from "@/styles";
import { COLORS, FONTS, SHADOWS, SPACING } from "@/theme";
import { useTranslation } from "react-i18next";
import Icon from "react-native-vector-icons/Ionicons";
import { AppDispatch, RootState } from "@/store";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/store/slices/User";
import { isArabic } from "@/i18n/utils";
import { getDeviceDetails } from "@/utils/deviceDetails";
import BackgroundWrapper from "@/components/BackgroundWrapper";
import images from "@/images";
import { toggleLang } from "@/store/slices/Lang";
import { useNavigation } from "@react-navigation/native";
import config from "@/constants";
import * as Device from "expo-device";
import { StackScreenProps } from "@react-navigation/stack";
import { TabParamList } from "@/navigation/StackScreens/AppStack";
import { useUnsubscribeNotificationsMutation } from "@/services/auth";

type Props = StackScreenProps<TabParamList, "Settings">;
const SettingsScreen: React.FC<Props> = () => {
  const navigator = useNavigation();
  const { t, i18n } = useTranslation();
  const { lang } = useSelector((state: RootState) => state.lang);
  const { userId, pushToken } = useSelector((state: RootState) => state.user);
  const [unsubscribe] = useUnsubscribeNotificationsMutation();
  const dispatch: AppDispatch = useDispatch();
  const handleLogout = () => {
    Alert.alert(t("logout"), t("logoutMessage"), [
      {
        text: t("cancel"),
        style: "cancel",
      },
      {
        text: t("confirm"),
        onPress: async () => {
          if (pushToken) await unsubscribe({ token: pushToken });
          dispatch(logout());
        },
      },
    ]);
  };
  const handleLogin = () => {
    navigator.navigate("Auth" as never);
  };
  const handleContactUs = () => {
    Linking.openURL(`tel:${config.contactPhoneNumber}`);
  };
  const openLocation = () => {
    Linking.openURL(config.storeLocation);
  };
  const toggleLanguage = () => {
    i18n.changeLanguage(lang === "en" ? "ar" : "en");
    dispatch(toggleLang());
  };

  return (
    <BackgroundWrapper>
      <View style={[globalStyles.tabContainer, styles.screen]}>
        <View
          style={{
            width: "100%",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: SPACING.m,
          }}
        >
          <Image
            source={images["logo"]}
            style={{ width: 100, height: 100, ...SHADOWS.s }}
          />
          <Text style={{ fontSize: FONTS.size.xl, fontWeight: "bold" }}>
            {t("appName")}
          </Text>
        </View>
        <Pressable
          android_ripple={{ color: COLORS.gray }}
          style={({ pressed }) => [
            styles.tile,
            styles.button,
            pressed && Platform.OS === "ios" ? styles.pressedEffect : null,
            isArabic(i18n.language, false),
          ]}
          onPress={toggleLanguage}
        >
          <Text style={[styles.text]}>{t("changeLang")}</Text>
          <Text style={styles.langText}>{lang === "en" ? "عربي" : "En"}</Text>
        </Pressable>
        <Pressable
          android_ripple={{ color: COLORS.gray }}
          style={({ pressed }) => [
            styles.button,
            styles.tile,
            pressed && Platform.OS === "ios" ? styles.pressedEffect : null,
            isArabic(i18n.language, false),
          ]}
          onPress={handleContactUs}
        >
          <Text style={[styles.text]}>{t("contactUs")}</Text>
          <Icon name="call-outline" size={25} color={COLORS.primary} />
        </Pressable>
        <Pressable
          android_ripple={{ color: COLORS.gray }}
          style={({ pressed }) => [
            styles.button,
            styles.tile,
            pressed && Platform.OS === "ios" ? styles.pressedEffect : null,
            isArabic(i18n.language, false),
          ]}
          onPress={openLocation}
        >
          <Text style={[styles.text]}>{t("laundryLocation")}</Text>
          <Icon name="location-outline" size={25} color={COLORS.primary} />
        </Pressable>

        <Pressable
          android_ripple={{ color: COLORS.gray }}
          style={({ pressed }) => [
            styles.tile,
            styles.button,
            pressed && Platform.OS === "ios" ? styles.pressedEffect : null,
            isArabic(i18n.language, false),
          ]}
          onPress={userId ? handleLogout : handleLogin}
        >
          <Text style={[styles.text]}>{userId ? t("logout") : t("login")}</Text>
          <Icon
            name={userId ? "exit-outline" : "enter-outline"}
            size={25}
            color={COLORS.primary}
          />
        </Pressable>
      </View>
    </BackgroundWrapper>
  );
};
const dims = getDeviceDetails().dimensions;
const styles = StyleSheet.create({
  screen: {
    paddingTop: dims.height * 0.07,
    paddingHorizontal: SPACING.l,
    gap: SPACING.s,
  },
  tile: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: "10%",
    paddingHorizontal: SPACING.l,
    backgroundColor: COLORS.background,
    borderRadius: SPACING.m,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
  },
  langText: {
    fontSize:
      Device.deviceType === Device.DeviceType.TABLET
        ? dims.width * 0.02
        : dims.width * 0.05,
    textAlign: "center",
    textDecorationLine: "underline",
    fontWeight: "bold",
    color: COLORS.primary,
  },
  text: {
    fontSize: FONTS.size.m,
  },
  button: {
    paddingVertical: 15,
    paddingHorizontal: 30,
  },
  pressedEffect: {
    opacity: 0.7,
    elevation: 0,
  },
});
export default SettingsScreen;
