import React, {useEffect} from 'react';
import {Pressable, StyleSheet, Image, Text} from "react-native";
import Animated, {useAnimatedStyle, useSharedValue, withTiming} from 'react-native-reanimated';
import {COLORS, FONTS, SPACING} from "@/theme";
import imageMap from "@/images";
import {SubCategory} from "@/types";
import {getDeviceDetails} from "@/utils/deviceDetails";
import * as Device from 'expo-device';


interface SubCategoryItemProps {
    item: SubCategory;
    isActive: boolean;
    onSelect: () => void;
}

const SubCategoryItem: React.FC<SubCategoryItemProps> = ({item, isActive, onSelect}) => {
    const scale = useSharedValue(isActive ? 1.1 : 1);
    const rotate = useSharedValue(isActive ? 1 : 0);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{scale: withTiming(scale.value, {duration: 200})}],
        backgroundColor: withTiming(isActive ? COLORS.primary : 'transparent', {duration: 200}),
    }));
    const animatedRotation = useAnimatedStyle(() => ({
        transform: [{rotate: withTiming(`${rotate.value * 180}deg`, {duration: 500})}],
    }));

    useEffect(() => {
        scale.value = isActive ? 1.1 : 1;
        rotate.value = isActive ? 1 : 0;
    }, [isActive]);

    return (
        <Pressable onPress={onSelect} accessibilityRole="button" accessibilityLabel={`Category: ${item.name}`}>
            <Animated.View style={[styles.catTab, animatedStyle]}>
                <Animated.View style={[animatedRotation, isActive && styles.catTabActive]}></Animated.View>
                <Image source={imageMap[item.icon]} style={styles.image}/>
                <Text style={[{fontSize: FONTS.size.s}, isActive && styles.catTextActive]}>
                    {item.name}
                </Text>
            </Animated.View>
        </Pressable>
    );
};
const dims = getDeviceDetails().dimensions;
const styles = StyleSheet.create({
    image: {
        width: Device.deviceType === Device.DeviceType.TABLET ? dims.width * 0.04 : dims.width * 0.1,
        height: Device.deviceType === Device.DeviceType.TABLET ? dims.width * 0.04 : dims.width * 0.1,
    },
    catTab: {
        width: Device.deviceType === Device.DeviceType.TABLET ? dims.width * 0.1 : dims.width * 0.18,
        height: Device.deviceType === Device.DeviceType.TABLET ? dims.width * 0.1 : dims.width * 0.18,
        justifyContent: "center",
        alignItems: "center",
        padding: SPACING.s,
        borderRadius: 100,
    },
    catTextActive: {
        color: COLORS.background,
    },
    catTabActive: {
        position: "absolute",
        width: Device.deviceType === Device.DeviceType.TABLET? dims.width * 0.1 : dims.width * 0.18,
        height: Device.deviceType === Device.DeviceType.TABLET ? dims.width * 0.1 : dims.width * 0.18,
        borderRadius: 100,
        borderStyle: "dotted",
        borderWidth: 3,
        borderColor: COLORS.background,
    },
});

export default SubCategoryItem;