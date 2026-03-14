import React from "react";
import {Animated, GestureResponderEvent, StyleSheet, Pressable} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import {COLORS} from "@/theme";
import {getDeviceDetails} from "@/utils/deviceDetails";

interface FloatingButtonProps {
    onPress: (event: GestureResponderEvent) => void;
    animatedValue: Animated.Value;
}

const FloatingButton: React.FC<FloatingButtonProps> = ({onPress, animatedValue}) => {
    const translateY = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [0, -20], // Floating effect
    });

    return (
        <Animated.View style={[styles.floatingButtonContainer, {transform: [{translateY}]}]}>
            <Pressable style={styles.floatingButton} onPress={onPress}>
                <Icon name="add-outline" size={30} color="white"/>
            </Pressable>
        </Animated.View>
    );
};
const dims = getDeviceDetails().dimensions;
const styles = StyleSheet.create({

    floatingButtonContainer: {
        position: "absolute",
        bottom: -2,
        alignSelf: "center",
        shadowColor: COLORS.black,
        borderRadius: 35,
    },
    floatingButton: {
        width: 60,
        height: 60,
        backgroundColor: COLORS.primary,
        borderRadius: 30,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: COLORS.black,
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 5
    },
});

export default FloatingButton;