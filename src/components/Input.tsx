import {Text, TextInput, StyleSheet, TextInputProps, View} from "react-native";
import React from "react";
import {COLORS, SPACING} from "@/theme";
import {useTranslation} from "react-i18next";

interface Props extends TextInputProps {
    placeholder?: string;
    value?: string;
    onChangeText?: (text: string) => void;
    secureTextEntry?: boolean
    style?: any;
    errorText?: string;
}

const Input: React.FC<Props> = ({placeholder, value, onChangeText, style, errorText, ...props}) => {
    const {i18n} = useTranslation();
    const customInputStyle = StyleSheet.flatten([styles.container, style, (i18n.language !== 'en') && {direction: 'rtl'}]);
    return (<View style={customInputStyle}>
        <TextInput placeholder={placeholder} placeholderTextColor={COLORS.gray} value={value} onChangeText={onChangeText}
                   style={[styles.input, errorText && styles.errorInput]} {...props}
                   textAlign={i18n.language !== 'en' ? "right" : "left"}/>
        {errorText && <Text style={styles.error}>{errorText}</Text>}
    </View>)
}

const styles = StyleSheet.create({
    container: {
        width: "100%",
    },
    error: {
        marginLeft: SPACING.s,
        color: COLORS.error,
        flexWrap: "nowrap"
    },
    errorInput: {
        borderWidth: 1,
        borderColor: COLORS.error,
    },
    input: {
        borderWidth: 1,
        width: '100%',
        borderColor: COLORS.gray,
        padding: SPACING.m,
        borderRadius: 12,
        backgroundColor: COLORS.background,
        color: COLORS.black
    },
})

export default Input;
