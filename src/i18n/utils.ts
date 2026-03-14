import {TextStyle, ViewStyle} from "react-native";

type Style = ViewStyle | TextStyle | undefined;
export const isArabic = (lang: string, reverseRow: boolean): Style => {
    if (lang === 'ar') {
        return reverseRow ? {
            flexDirection: 'row-reverse'
        } : {
            direction: "rtl"
        }
    }
    return undefined
};