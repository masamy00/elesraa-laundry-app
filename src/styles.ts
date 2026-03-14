import {StyleSheet} from "react-native";
import {COLORS, SPACING, FONTS, SHADOWS} from "@/theme";
import {getDeviceDetails} from "@/utils/deviceDetails";

const dims = getDeviceDetails().dimensions;
export const globalStyles = StyleSheet.create({
    container: {
        flex: 1,
        width: "100%",
    },
    authPagesContainer: {
        justifyContent: "center",
        alignItems: "center",
        width: dims.width * 0.9,
        gap: SPACING.s,
        padding: SPACING.m,
    },
    tabContainer: {
        flex: 1,
        paddingVertical: SPACING.xxl,
    },
    text: {
        fontSize: FONTS.size.m,
        color: COLORS.black,
        fontFamily: FONTS.regular,
    },
    title: {
        fontSize: FONTS.size.l,
        fontWeight: "bold",
        color: COLORS.primary,
    },
    button: {
        backgroundColor: COLORS.primary,
        paddingVertical: SPACING.s,
        paddingHorizontal: SPACING.l,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
        ...SHADOWS.m,
    },
    buttonText: {
        fontSize: FONTS.size.m,
        color: COLORS.white,
        fontWeight: "bold",
    },
    background: {
        flex: 1, // Cover the entire screen
        justifyContent: "center", // Center content
        alignItems: "center",
    },
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.3)", // Optional overlay for better readability
    },
});

export default globalStyles;
