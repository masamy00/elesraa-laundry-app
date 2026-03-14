import React, {useRef, useState} from 'react';
import {
    View,
    Text,
    StyleSheet,
    ImageBackground,
    Alert,
    Keyboard,
    Pressable
} from 'react-native';
// @ts-ignore
import {StackScreenProps} from '@react-navigation/stack';
import {useTranslation} from "react-i18next";
import {COLORS, FONTS, SPACING} from "@/theme";
import ButtonWT from "@/components/ButtonWT";
import globalStyles from "@/styles";
import LoadingOverlay from "@/components/LoadingOverlay";
import OTPTextInput from "react-native-otp-textinput";
import OTPTextView from "react-native-otp-textinput";
import Clipboard from 'expo-clipboard';
import {useRequestResetMutation, useSendOtpMutation, useVerifyOtpMutation} from "@/services/auth";
import {SignUpStackParamList} from "@/navigation/StackScreens/SignupStack";
import {OTPStackParamList} from "@/navigation/StackScreens/ResetPasswordStack";
import AvoidKeyboardContainer from "@/components/AvoidKeyboardContainer";


const OTPScreenFactory = (isSignUp: boolean) => {
    type Props = StackScreenProps<SignUpStackParamList, 'OTP'> | StackScreenProps<OTPStackParamList, 'OTP'>;
    return ({route, navigation}: Props) => {
        const [verifyOtp, {isLoading: isVerifyOtpLoading}] = useVerifyOtpMutation()
        const [sendOtp, {isLoading: isSendOtpLoading}] = useSendOtpMutation()
        const [requestReset, {isLoading: isRequestLoading}] = useRequestResetMutation()
        const isLoading = isVerifyOtpLoading || isSendOtpLoading || isRequestLoading;
        const {phone} = route.params;
        const [otp, setOtp] = useState<string>('');
        const otpInput = useRef<OTPTextView>(null);
        const {t} = useTranslation();
        const handleCellTextChange = async (text: string, i: number) => {
            if (i === 0) {
                const clippedText = await Clipboard.getStringAsync();
                if (clippedText.slice(0, 1) === text) {
                    otpInput.current?.setValue(clippedText, true);
                }
            }
        };
        const goBack = () => {
            navigation.goBack();
        };
        const goNext = async () => {
            try {
                Keyboard.dismiss();
                if (otp.length !== 6) {
                    throw {message: "Please, Insert the Received OTP"};
                }
                const result = await verifyOtp({
                    phone_number: phone,
                    otp,
                    purpose: isSignUp ? "signup" : "password_reset"
                })
                if ("error" in result) {
                    throw {message: "Invalid or expired OTP."};
                }
                if (isSignUp) {
                    navigation.navigate('UserInfo', {phone: phone});
                } else {
                    navigation.navigate('ResetPassword', {phone: phone, resetToken: result.data.reset_token});
                }
            } catch (error: any) {
                console.error(error);
                Alert.alert(error.message);
            }
        };

        return (
            <ImageBackground
                source={require('@/images/background-inv.png')} // Local Image
                style={globalStyles.container}
                resizeMode="cover" // Options: cover, contain, stretch, repeat, center
            >
                <AvoidKeyboardContainer
                >
                    <View style={globalStyles.authPagesContainer}>
                        <Text style={styles.title}>{isSignUp ? t('signUp') : t("resetPassword")}</Text>
                        <Text style={styles.subtitle}>{t('otpSubtitle')} {phone}</Text>
                        <OTPTextInput ref={otpInput} handleCellTextChange={handleCellTextChange}
                                      handleTextChange={setOtp} autoFocus={true} tintColor={COLORS.primary}
                                      inputCount={6}
                                      textInputStyle={{backgroundColor: COLORS.background, borderRadius: 10}}/>
                        <Pressable onPress={async () => {
                            if (isSignUp) {
                                await sendOtp({phone_number: phone})
                            } else {
                                await requestReset({phone_number: phone})
                            }
                        }}>
                            <Text style={styles.link}>Resend OTP</Text>
                        </Pressable>
                        <View style={{flexDirection: "row", gap: SPACING.m}}>
                            <ButtonWT
                                text={t('previous')}
                                btnStyle={styles.button}
                                textStyle={styles.buttonText}
                                onPress={goBack}/>
                            <ButtonWT
                                text={t('next')}
                                btnStyle={styles.button}
                                textStyle={styles.buttonText}
                                onPress={goNext}/>
                        </View>
                    </View>
                </AvoidKeyboardContainer>
                {
                    isLoading && <LoadingOverlay/>
                }
            </ImageBackground>
        )
            ;
    }
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: SPACING.m,
        backgroundColor: COLORS.background,
    },
    subtitle: {
        textAlign: 'center',
        marginBottom: SPACING.m,
        color: COLORS.lightGray,
    },
    title: {
        fontSize: FONTS.size.xl,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: SPACING.m,
        color: COLORS.background
    },
    innerContainer: {
        alignItems: 'center',
        gap: SPACING.s,
    },
    button: {backgroundColor: COLORS.background, width: '40%'},
    buttonText: {color: COLORS.primary},
    link: {
        textAlign: 'center',
        color: COLORS.background,
        marginTop: SPACING.s,
        fontSize: FONTS.size.m,
        textDecorationLine: "underline"
    },
});
export default OTPScreenFactory;
