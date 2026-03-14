import React, { useState } from "react";
import {
  Text,
  Pressable,
  StyleSheet,
  View,
  ImageBackground,
  Image,
  Alert,
  Keyboard,
} from "react-native";
import { StackScreenProps } from "@react-navigation/stack";
import { useTranslation } from "react-i18next";
import globalStyles from "@/styles";
import { COLORS, FONTS, SPACING } from "@/theme";
import Input from "@/components/Input";
import ButtonWT from "@/components/ButtonWT";
import { AppDispatch } from "@/store";
import { useDispatch } from "react-redux";
import { login } from "@/store/slices/User";
import { getDeviceDetails } from "@/utils/deviceDetails";
import { isValidEgyptPhoneNumber } from "@/utils/validations";
import LoadingOverlay from "@/components/LoadingOverlay";
import {
  useSignInMutation,
  useSubscribeNotificationsMutation,
} from "@/services/auth";
import Icon from "react-native-vector-icons/Ionicons";
import { AuthStackParamList } from "@/navigation/StackScreens/AuthStack";
import AvoidKeyboardContainer from "@/components/AvoidKeyboardContainer";
import useExpoPushNotification from "@/hooks/useExpoPushNotification";

type Props = StackScreenProps<AuthStackParamList, "Login">;

const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const [signIn, { isLoading: isSignLoading }] = useSignInMutation();
  const [subscribe, { isLoading: isSubLoading }] =
    useSubscribeNotificationsMutation();
  const isLoading = isSignLoading || isSubLoading;
  const dispatch: AppDispatch = useDispatch();
  const { t, i18n } = useTranslation();
  const [phone, setPhone] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [expoPushToken] = useExpoPushNotification();

  console.log("App => ", expoPushToken);

  const handleLogin = async () => {
    if (!isValidEgyptPhoneNumber(phone) || password.length < 6) {
      Alert.alert(t("error"), "Enter Valid Phone & Password");
      return;
    }

    try {
      const result = await signIn({
        phone_number: phone,
        password: password,
      }).unwrap();

      dispatch(
        login({
          userId: result.user.id,
          phone: result.user.phone_number,
          firstName: result.user.first_name,
          lastName: result.user.last_name,
          isStaff: result.user.is_staff,
          isDelivery: result.user.is_delivery,
          token: `${result.token_type} ${result.access_token}`,
          pushToken: expoPushToken,
        })
      );

      await subscribe({ token: expoPushToken });

      navigation.reset({ index: 0, routes: [{ name: "Main" }] });
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  return (
    <ImageBackground
      source={require("@/images/background-inv.png")} // Local Image
      style={globalStyles.container}
      resizeMode="cover" // Options: cover, contain, stretch, repeat, center
    >
      <AvoidKeyboardContainer>
        <View style={globalStyles.authPagesContainer}>
          <Image source={require("@/logo/icon.png")} style={styles.image} />
          <Text style={styles.title}>{t("login")}</Text>
          <Input
            keyboardType="numeric"
            placeholder={t("phone")}
            maxLength={11}
            value={phone}
            onChangeText={setPhone}
          />
          <Input
            placeholder={t("password")}
            value={password}
            onChangeText={setPassword}
            textContentType="password"
            secureTextEntry
            autoCapitalize="none"
          />
          <Pressable
            onPress={() => {
              Keyboard.dismiss();
              navigation.navigate("Reset");
            }}
            style={{ marginLeft: SPACING.m, width: "100%" }}
          >
            <Text
              style={[
                styles.link,
                { textAlign: i18n.language === "en" ? "left" : "right" },
              ]}
            >
              {t("forgetPassword")}
            </Text>
          </Pressable>
          <ButtonWT
            text={t("loginButton")}
            btnStyle={styles.button}
            textStyle={styles.buttonText}
            onPress={handleLogin}
          />
          <Pressable
            onPress={() => {
              Keyboard.dismiss();
              navigation.navigate("Signup");
            }}
          >
            <Text style={[styles.link, { textAlign: "center" }]}>
              {t("signUpText")}
            </Text>
          </Pressable>
        </View>
      </AvoidKeyboardContainer>
      <Pressable
        style={styles.closeButton}
        onPress={() => {
          Keyboard.dismiss();
          navigation.reset({ index: 0, routes: [{ name: "Main" }] });
        }}
      >
        <Icon name="close" size={30} color={COLORS.background} />
      </Pressable>
      {isLoading && <LoadingOverlay />}
    </ImageBackground>
  );
};

const dims = getDeviceDetails().dimensions;

const styles = StyleSheet.create({
  title: {
    fontSize: FONTS.size.xl,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: SPACING.m,
    color: COLORS.background,
  },
  image: {
    width: dims.width,
    height: dims.height * 0.13,
    aspectRatio: 1,
    resizeMode: "cover",
  },
  langBtn: {
    padding: 20,
    borderRadius: 25,
    alignSelf: "center",
  },
  closeButton: {
    position: "absolute",
    top: "5%",
    right: SPACING.s,
    borderRadius: 50,
    padding: SPACING.s,
  },
  langText: {
    fontSize: FONTS.size.m,
    textAlign: "center",
    textDecorationLine: "underline",
    color: COLORS.background,
  },
  button: { backgroundColor: COLORS.background, width: "50%" },
  buttonText: { color: COLORS.primary },
  link: {
    color: COLORS.background,
    marginTop: SPACING.s,
    fontSize: FONTS.size.m,
    textDecorationLine: "underline",
  },
});

export default LoginScreen;
