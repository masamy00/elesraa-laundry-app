import React, {useEffect, useRef, useState} from "react";
import {Animated, StyleSheet, Pressable, Keyboard} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import FloatingButton from "@/components/FloatingButton";
import TabShape from "@/components/TabBar/TabShape";
import {COLORS, SPACING} from "@/theme";
import GradientCircle from "@/components/TabBar/GradientCircle";
import {getDeviceDetails} from "@/utils/deviceDetails";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import {useHeaderVisibility} from "@/hooks/useHeaderVisibility";

interface CustomTabBarProps {
    state: any;
    navigation: any;
}

const AppTabBar: React.FC<CustomTabBarProps> = ({
                                                    state,
                                                    navigation,
                                                }) => {
    const insets = useSafeAreaInsets();
    const animatedValue = new Animated.Value(0);
    const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
    const scaleAnimations = state.routes.map(
        () => useRef(new Animated.Value(1)).current
    );
    const { visible } = useHeaderVisibility();
    const slideAnim = useRef(new Animated.Value(0)).current; // 0: visible, 1: hidden

    const handlePress = (index: number, route: any) => {
        if (index === 2) {
            // Floating button animation
            Animated.sequence([
                Animated.timing(animatedValue, {
                    toValue: 1,
                    duration: 100,
                    useNativeDriver: true,
                }),
                Animated.timing(animatedValue, {
                    toValue: 0,
                    duration: 100,
                    useNativeDriver: true,
                }),
            ]).start(() => {
                navigation.navigate(route.name);
            });
        } else {
            navigation.navigate(route.name);
        }
    };

    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener(
            "keyboardDidShow",
            () => {
                setIsKeyboardVisible(true);
            }
        );
        const keyboardDidHideListener = Keyboard.addListener(
            "keyboardDidHide",
            () => {
                setIsKeyboardVisible(false);
            }
        );

        return () => {
            keyboardDidShowListener.remove();
            keyboardDidHideListener.remove();
        };
    }, []);
    useEffect(() => {
        scaleAnimations.forEach(
            (anim: Animated.Value | Animated.ValueXY, index: string | number) => {
                if (index === state.index) {
                    Animated.spring(anim, {
                        toValue: 1.3,
                        useNativeDriver: true,
                    }).start();
                } else {
                    Animated.spring(anim, {
                        toValue: 1,
                        useNativeDriver: true,
                    }).start();
                }
            }
        );
    }, [state.index]);
    useEffect(() => {
        Animated.timing(slideAnim, {
            toValue: visible ? 0 : 1,
            duration: 200,
            useNativeDriver: true,
        }).start();
    }, [visible]);

    return (
        <>
            {!isKeyboardVisible && (
                <Animated.View
                    style={[
                        styles.tabContainer,
                        {
                            paddingBottom: insets.bottom || SPACING.s,
                            transform: [{
                                translateY: slideAnim.interpolate({
                                    inputRange: [0, 1],
                                    outputRange: [0, 100], // slide down 100px when hidden
                                })
                            }],
                            opacity: slideAnim.interpolate({
                                inputRange: [0, 1],
                                outputRange: [1, 0],
                            })
                        }
                    ]}
                >
                    <TabShape style={styles.backgroundContainer} color={COLORS.primary} height={(insets.bottom || 0) + 70}/>
                    {state.routes.map((route: any, index: number) => {
                        let tabElement;
                        const isFocused = state.index === index;
                        if (index === 2) {
                            tabElement = (
                                <FloatingButton
                                    onPress={() => handlePress(index, route)}
                                    animatedValue={animatedValue}
                                />
                            );
                        } else {
                            const iconName =
                                route.name === "Home"
                                    ? "home-outline"
                                    : route.name === "History"
                                        ? "receipt-outline"
                                        : route.name === "Settings"
                                            ? "cog-outline"
                                            : "person-outline";

                            tabElement = (
                                <Animated.View
                                    style={{transform: [{scale: scaleAnimations[index]}]}}
                                >
                                    <Icon
                                        name={iconName}
                                        color={isFocused ? COLORS.primary : COLORS.background}
                                        size={25}
                                    />
                                </Animated.View>
                            );
                        }
                        return (
                            <Pressable
                                key={index}
                                onPress={() => handlePress(index, route)}
                                style={styles.tabButton}
                            >
                                <GradientCircle
                                    show={isFocused && index !== 2}
                                    colors={[COLORS.background, COLORS.white]}
                                />
                                {tabElement}
                            </Pressable>
                        );
                    })}
                </Animated.View>
            )}
        </>
    );
};
const dims = getDeviceDetails().dimensions;
const styles = StyleSheet.create({
    tabContainer: {
        position: "absolute",
        bottom: -10, // Changed from -5 to 0 to ensure tab bar is fully visible
        width: '100%', // Added to ensure full width
        height: 100,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",
        zIndex: 100,
        paddingBottom: SPACING.s,
        elevation: 5,
    },
    backgroundContainer: {
        position: "absolute", // Makes it a background layer
        backgroundColor: "transparent",
    },
    tabButton: {
        width: dims.width / 5,
        alignItems: "center",
        justifyContent: "center",
    },
});

export default AppTabBar;
