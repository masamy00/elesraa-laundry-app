import React, {useEffect, useState} from "react";
import {Text, Animated, StyleSheet} from "react-native";
import {COLORS, FONTS, SPACING} from "@/theme";
import {getDeviceDetails} from "@/utils/deviceDetails";

interface Props {
    text: string,
    showSuccess: boolean,
    setShowSuccess: (show: boolean) => void;
}

const TopBanner: React.FC<Props> = ({text, showSuccess, setShowSuccess}) => {
    const [fadeAnim] = useState(new Animated.Value(0));
    useEffect(() => {
        if (showSuccess) {
            // Fade in
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }).start();

            // Auto hide after 3 seconds
            const timer = setTimeout(() => {
                Animated.timing(fadeAnim, {
                    toValue: 0,
                    duration: 300,
                    useNativeDriver: true,
                }).start(() => setShowSuccess(false));
            }, 3000);

            return () => clearTimeout(timer);
        }
    }, [showSuccess]);
    return (
        <Animated.View style={[styles.successBanner, {opacity: fadeAnim}]}>
            <Text style={styles.successText}>{text}</Text>
        </Animated.View>
    );
}
const dims = getDeviceDetails().dimensions;
const styles = StyleSheet.create({
    successBanner: {
        position: 'absolute',
        top: dims.height * 0.05,
        left: 0,
        right: 0,
        backgroundColor: COLORS.primary,
        padding: SPACING.m,
        borderRadius: 5,
        marginHorizontal: SPACING.s,
        marginBottom: -30,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    successText: {
        color: COLORS.white,
        fontSize: FONTS.size.m,
        fontWeight: 'bold',
    }
});

export default TopBanner;
