// components/AppIcon.tsx
import React from 'react';
import {View} from 'react-native';
import {COLORS} from '@/theme';
import ICONS from "@/icons";


type Props = {
    name: keyof typeof ICONS;
    size?: number;
    strokeWidth?: number;
    stroke?: string;
    fill?: string;
};

const AppIcon = ({name, size = 100, strokeWidth = 12, stroke = COLORS.background, fill = "transparent"}: Props) => {
    const SvgIcon = ICONS[name];

    if (!SvgIcon) {
        console.warn(`Icon "${name}" not found.`);
        return null;
    }

    return (
        <View>
            <SvgIcon width={size} height={size} strokeWidth={strokeWidth} stroke={stroke} fill={fill}/>
        </View>
    );
};

export default AppIcon;
