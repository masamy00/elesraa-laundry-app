import React, {useEffect, useRef, useState, useCallback} from "react";
import {Animated, StyleSheet, View} from "react-native";
import {SPACING} from "@/theme";
import {getDeviceDetails} from "@/utils/deviceDetails";

const images = [
    require("@/icons/png/clothes.png"),
    require("@/icons/png/iron.png"),
    require("@/icons/png/washing-dish.png"),
    require("@/icons/png/washing-machine.png"),
];

const LoadingOverlay: React.FC = () => {
    const IMAGE_CHANGE_INTERVAL = 1200; // ms
    const FADE_DURATION = 400; // ms
    const [imageIndex, setImageIndex] = useState<number>(0);
    const opacityAnim = useRef(new Animated.Value(1)).current;
    const nextImageIndexRef = useRef(0);

    const cycleImage = useCallback(() => {
        // First fade out
        Animated.timing(opacityAnim, {
            toValue: 0,
            duration: FADE_DURATION,
            useNativeDriver: true,
        }).start(() => {
            // Update the index after fade out is complete
            nextImageIndexRef.current = (nextImageIndexRef.current + 1) % images.length;
            setTimeout(() => {
                setImageIndex(nextImageIndexRef.current);
            }, 0);

            // Then fade in
            Animated.timing(opacityAnim, {
                toValue: 1,
                duration: FADE_DURATION,
                useNativeDriver: true,
            }).start();
        });
    }, [opacityAnim]);

    useEffect(() => {
        // Set initial reference value
        nextImageIndexRef.current = imageIndex;

        const interval = setInterval(cycleImage, IMAGE_CHANGE_INTERVAL);
        return () => clearInterval(interval);
    }, [cycleImage]);

    return (
        <View style={styles.container}>
            <Animated.Image
                source={images[imageIndex]}
                style={[styles.image, {opacity: opacityAnim}]}
            />
        </View>
    );
};

const dims = getDeviceDetails().dimensions;
const styles = StyleSheet.create({
    container: {
        height: dims.height,
        position: "absolute",
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        justifyContent: "center",
        backgroundColor: "rgba(0,0,0,0.6)",
        alignItems: "center",
        padding: SPACING.m,
        gap: SPACING.s,
        zIndex: 10000,
    },
    image: {
        width: "25%",
        height: "25%",
        resizeMode: "contain",
    },
});

export default LoadingOverlay;
