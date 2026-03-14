import React, {useState} from 'react';
import {View, Text, StyleSheet, ImageBackground, Alert, Keyboard} from 'react-native';
import {StackScreenProps} from '@react-navigation/stack';
import {useTranslation} from "react-i18next";
import {COLORS, FONTS, SPACING} from "@/theme";
import Input from "@/components/Input";
import ButtonWT from "@/components/ButtonWT";
import globalStyles from "@/styles";
import {SignUpForm} from "@/types";
import {validateSignUpForm} from "@/utils/validations";
import LoadingOverlay from "@/components/LoadingOverlay";
import {useSignUpMutation} from "@/services/auth";
import {SignUpStackParamList} from "@/navigation/StackScreens/SignupStack";
import AvoidKeyboardContainer from "@/components/AvoidKeyboardContainer";
import imageMap from "@/images";


type Props = StackScreenProps<SignUpStackParamList, 'UserInfo'>;

// @ts-ignore
const UserInfoScreen: React.FC<Props> = ({route, navigation}) => {
    const [signUp, {isLoading}] = useSignUpMutation()
    const [formData, setFormData] = useState<SignUpForm>({
        firstName: "",
        lastName: "",
        phone: "",
        password: "",
        confirmPassword: ""
    })
    const [errors, setErrors] = useState<SignUpForm>()
    const {t} = useTranslation();
    const goBack = () => {
        navigation.goBack();
    };
    // @ts-ignore
    const handleSignup = async () => {
        Keyboard.dismiss()
        // @ts-ignore
        handleTextChange("phone")(route.params?.phone || "");
        const err = validateSignUpForm(formData)
        if (err) {
            setErrors(err)
            return
        }
        try {
            await signUp({
                first_name: formData?.firstName!,
                last_name: formData?.lastName!,
                phone_number: formData?.phone!,
                password: formData?.password!
            })
            navigation.replace('Login');
        } catch (error: any) {
            Alert.alert(error.message);

        }
    };

    const handleTextChange = (key: keyof SignUpForm) => {
        return (text: string) => {
            setFormData((prev: any) => ({...prev, [key]: text}))
            setErrors((prev: any) => ({...prev, [key]: undefined}))
        }
    }

    return (
        <ImageBackground
            source={imageMap.backgroundInv} // Local Image
            style={globalStyles.container}
            resizeMode="cover" // Options: cover, contain, stretch, repeat, center
        >
            <AvoidKeyboardContainer>
                <View style={globalStyles.authPagesContainer}>
                    <Text style={styles.title}>{t('signUp')}</Text>
                    <Input placeholder={t('firstName')} value={formData.firstName}
                           onChangeText={handleTextChange("firstName")}
                           errorText={errors?.firstName ? t(errors.firstName) : undefined}/>
                    <Input placeholder={t('lastName')} value={formData.lastName}
                           onChangeText={handleTextChange("lastName")}
                           errorText={errors?.lastName ? t(errors.lastName) : undefined}/>
                    <Input placeholder={t('password')} value={formData.password}
                           onChangeText={handleTextChange("password")}
                           errorText={errors?.password ? t(errors.password) : undefined}
                           textContentType="password"
                           secureTextEntry
                           autoCapitalize="none"/>
                    <Input placeholder={t('confirmPassword')} value={formData.confirmPassword}
                           onChangeText={handleTextChange("confirmPassword")}
                           errorText={errors?.confirmPassword ? t(errors.confirmPassword) : undefined}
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
                            text={t('signUp')}
                            btnStyle={styles.button}
                            textStyle={styles.buttonText}
                            onPress={handleSignup}/>
                    </View>
                </View>
            </AvoidKeyboardContainer>
            {
                isLoading && <LoadingOverlay/>
            }
        </ImageBackground>
    )
        ;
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
export default UserInfoScreen;
