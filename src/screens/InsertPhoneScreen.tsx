import React, {useState} from "react";
import {
    Text,
    Pressable,
    StyleSheet,
    ImageBackground,
    Alert,
    Keyboard, View,
} from "react-native";
import {StackScreenProps} from "@react-navigation/stack";
import {useTranslation} from "react-i18next";
import {COLORS, FONTS, SPACING} from "@/theme";
import Input from "@/components/Input";
import ButtonWT from "@/components/ButtonWT";
import globalStyles from "@/styles";
import {checkIfEmpty, isValidEgyptPhoneNumber} from "@/utils/validations";
import LoadingOverlay from "@/components/LoadingOverlay";
import {useRequestResetMutation, useSendOtpMutation} from "@/services/auth";
import {OTPStackParamList} from "@/navigation/StackScreens/ResetPasswordStack";
import {SignUpStackParamList} from "@/navigation/StackScreens/SignupStack";
import AvoidKeyboardContainer from "@/components/AvoidKeyboardContainer";


const InsertPhoneScreenFactory = (isSignUp: boolean) => {
    type paramList = SignUpStackParamList | OTPStackParamList;
    type Props = StackScreenProps<paramList, "InsertPhone">;

    return ({navigation}: Props) => {
        const [requestReset, {isLoading: isRequestLoading}] =
            useRequestResetMutation();
        const [sendOtp, {isLoading: isSending}] = useSendOtpMutation();
        const isLoading = isSending || isRequestLoading;
        const [phone, setPhone] = useState<string>("");
        const [error, setError] = useState<string>();
        const {t} = useTranslation();

        const goNext = async () => {
            try {
                if (checkIfEmpty(phone)) {
                    setError("fieldIsRequired");
                    return;
                } else if (!isValidEgyptPhoneNumber(phone)) {
                    setError("invalidPhone");
                    return;
                }
                if (isSignUp) {
                    await sendOtp({phone_number: phone});
                } else {
                    await requestReset({phone_number: phone});
                }
                navigation.navigate("OTP", {phone: phone});
            } catch (error: any) {
                Alert.alert("Unexpected Error");
                console.error(error);
            }
        };

        const handleTextChange = (text: string) => {
            setPhone(text);
            setError(undefined);
        };

        return (
            <ImageBackground
                source={require("@/images/background-inv.png")} // Local Image
                style={globalStyles.container}
                resizeMode="cover" // Options: cover, contain, stretch, repeat, center
            >

                <AvoidKeyboardContainer
                >
                    <View style={globalStyles.authPagesContainer}>

                        <Text style={styles.title}>
                            {isSignUp ? t("signUp") : t("resetPassword")}
                        </Text>
                        <Input
                            keyboardType="numeric"
                            placeholder={t("phone")}
                            value={phone}
                            maxLength={13}
                            onChangeText={handleTextChange}
                            errorText={error ? t(error) : undefined}
                            style={{width: "100%"}}
                        />
                        <ButtonWT
                            text={t("next")}
                            btnStyle={styles.button}
                            textStyle={styles.buttonText}
                            onPress={goNext}
                        />
                        <Pressable
                            onPress={() => {
                                Keyboard.dismiss();
                                navigation.navigate("Login");
                            }}
                        >
                            <Text style={styles.link}>
                                {isSignUp ? t("alreadyHaveAccount") : t("backToLogin")}
                            </Text>
                        </Pressable>
                    </View>
                </AvoidKeyboardContainer>
                {isLoading && <LoadingOverlay/>}
            </ImageBackground>
        );
    };
};
const styles = StyleSheet.create({
    title: {
        fontSize: FONTS.size.xl,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: SPACING.m,
        color: COLORS.background,
    },
    innerContainer: {
        paddingHorizontal: SPACING.m,
        justifyContent: "center",
        alignItems: "center",
        gap: SPACING.s,
    },
    button: {backgroundColor: COLORS.background, width: "50%"},
    buttonText: {color: COLORS.primary, textAlign: "center"},
    link: {
        textAlign: "center",
        color: COLORS.background,
        marginTop: SPACING.s,
        fontSize: FONTS.size.m,
        textDecorationLine: "underline",
    },
});
export default InsertPhoneScreenFactory;
