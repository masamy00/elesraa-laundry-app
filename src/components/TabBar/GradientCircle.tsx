import React, {useEffect, useRef} from "react";
import {Animated, StyleSheet, ViewProps} from "react-native";
import {LinearGradient} from "expo-linear-gradient";
import {SHADOWS} from "@/theme";

interface Props extends ViewProps {
    show: boolean;
    colors: readonly [string, string, ...string[]];
    style?: any;
}

export default function GradientCircle({show, colors, style}: Props) {
    const opacity = useRef(new Animated.Value(0)).current;
    const scale = useRef(new Animated.Value(0.5)).current; // Start small for a pop effect

    useEffect(() => {
        if (show) {
            Animated.parallel([
                Animated.timing(opacity, {
                    toValue: 1,
                    duration: 300,
                    useNativeDriver: true,
                }),
                Animated.spring(scale, {
                    toValue: 1,
                    speed: 8,
                    bounciness: 6,
                    useNativeDriver: true,
                }),
            ]).start();
        } else {
            Animated.parallel([
                Animated.timing(opacity, {
                    toValue: 0,
                    duration: 300,
                    useNativeDriver: true,
                }),
                Animated.timing(scale, {
                    toValue: 0.5,
                    duration: 200,
                    useNativeDriver: true,
                }),
            ]).start();
        }
    }, [show]);

    return (
        <Animated.View
            style={[
                styles.circleContainer,
                style,
                {
                    opacity,
                    transform: [{scale}],
                },
            ]}
        >
            <LinearGradient
                colors={colors}
                start={{x: 0, y: 0}}
                end={{x: 1, y: 1}}
                style={styles.circle}
            />
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    circleContainer: {
        position: "absolute",
        ...SHADOWS.s
    },
    circle: {
        width: 50,
        height: 50,
        borderRadius: 20,
    },
});
