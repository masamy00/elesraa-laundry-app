import React from 'react';
import {Pressable, StyleSheet, Text, TextStyle, ViewStyle} from 'react-native';
import {COLORS, FONTS, SPACING} from "@/theme";
import {useTranslation} from "react-i18next";
import {useDispatch, useSelector} from "react-redux";
import {AppDispatch, RootState} from "@/store";
import {toggleLang} from "@/store/slices/Lang";

interface Props {
    btnStyle?: ViewStyle;
    textStyle?: TextStyle;
}

const LanguageButton: React.FC<Props> = ({btnStyle, textStyle}) => {
    const {i18n} = useTranslation();
    const {lang} = useSelector((state: RootState) => state.lang);
    const dispatch = useDispatch<AppDispatch>();

    const toggleLanguage = () => {
        i18n.changeLanguage(lang === 'en' ? 'ar' : 'en');
        dispatch(toggleLang())
    };
    return (<Pressable style={[styles.langBtn, btnStyle]} onPress={toggleLanguage}><Text
            style={[styles.langText, textStyle]}>{(i18n.language === 'en' ? "عربي" : "En")}</Text>
        </Pressable>
    )
};

const styles = StyleSheet.create({
    languageContainer: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: SPACING.s},
    langBtn: {
        padding: 20,
        borderRadius: 25,
        alignSelf: 'center',
    },
    langText: {
        fontSize: FONTS.size.m,
        textAlign: 'center',
        textDecorationLine: "underline",
        fontWeight: 'bold',
        color: COLORS.primary,
    },
});

export default LanguageButton;
