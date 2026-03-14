import React, {useState} from 'react';
import {View, Text, StyleSheet, ImageBackground, Alert, Keyboard} from 'react-native';
// @ts-ignore
import {StackScreenProps} from '@react-navigation/stack';
import {useTranslation} from "react-i18next";
import {COLORS, FONTS, SPACING} from "@/theme";
import Input from "@/components/Input";
import ButtonWT from "@/components/ButtonWT";
import globalStyles from "@/styles";
import {isInvalidPassword} from "@/utils/validations";
import LoadingOverlay from "@/components/LoadingOverlay";
import {useResetPasswordMutation} from "@/services/auth";
import {OTPStackParamList} from "@/navigation/StackScreens/ResetPasswordStack";
import AvoidKeyboardContainer from "@/components/AvoidKeyboardContainer";


type Props = StackScreenProps<OTPStackParamList, 'ResetPassword'>;

const ResetPasswordScreen: React.FC<Props> = ({route, navigation}) => {
    const [resetUserPassword, {isLoading}] = useResetPasswordMutation()
    const [newPassword, setNewPassword] = useState<string>("");
    const [error, setError] = useState<string>();
    const {phone, resetToken} = route.params;
    const {t} = useTranslation();
    const goBack = () => {
        Keyboard.dismiss();
        navigation.goBack();
    };
    const resetPassword = async () => {
        if (isInvalidPassword(newPassword)) {
            setError("invalidNewPassword")
            return
        }
        try {
            await resetUserPassword({reset_token: resetToken, new_password: newPassword})
            navigation.replace('Login');
        } catch (error: any) {
            Alert.alert(error.message);
            console.error(error);
        }
    };

    const handleTextChange = (text: string) => {
        setNewPassword(text)
        setError(undefined)
    }

    return (
        <ImageBackground
            source={require('@/images/background-inv.png')} // Local Image
            style={globalStyles.container}
            resizeMode="cover" // Options: cover, contain, stretch, repeat, center
        >
            <AvoidKeyboardContainer>
                <View style={globalStyles.authPagesContainer}>
                    <Text style={styles.title}>{t('resetPassword')}</Text>
                    <Text style={styles.subtitle}>{t('otpSubtitle')} {phone}</Text>
                    <Input placeholder={t('newPassword')}
                           value={newPassword}
                           onChangeText={handleTextChange}
                           errorText={error ? t(error) : undefined}
                           textContentType="password"
                           secureTextEntry
                           autoCapitalize="none"/>
                    <View style={{flexDirection: "row", gap: SPACING.m}}>
                        <ButtonWT
                            text={t('previous')}
                            btnStyle={styles.button}
                            textStyle={styles.buttonText}
                            onPress={goBack}/>
                        <ButtonWT
                            text={t('submit')}
                            btnStyle={styles.button}
                            textStyle={styles.buttonText}
                            onPress={resetPassword}/>
                    </View>
                </View>
            </AvoidKeyboardContainer>
            {
                isLoading && <LoadingOverlay/>
            }
        </ImageBackground>
    );
};
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: SPACING.m,
        backgroundColor: COLORS.background,
    },
    title: {
        fontSize: FONTS.size.xl,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: SPACING.m,
        color: COLORS.background
    },
    subtitle: {
        textAlign: 'center',
        marginBottom: SPACING.m,
        color: COLORS.lightGray,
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
export default ResetPasswordScreen;
