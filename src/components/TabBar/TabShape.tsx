import React, {useMemo} from "react";
import {Dimensions, StyleSheet} from "react-native";
import Svg, {Path, Defs, ClipPath, Circle, LinearGradient, Stop} from "react-native-svg";
import {curveBasis, line} from "d3-shape";
import {useTheme} from "react-native-paper";
import {COLORS} from "@/theme";
import {getDeviceDetails} from "@/utils/deviceDetails";
import * as Device from "expo-device";

const {width: wWidth} = Dimensions.get("window");

// Define Props Type
interface TabsShapeProps {
    style?: any;
    color?: string;
    height?: number;
}

const TabShape: React.FC<TabsShapeProps> = ({style, color = "white", height = 70}) => {
    const dims = getDeviceDetails().dimensions;
    const tabWidth = wWidth / 5;
    const theme = useTheme();

    // Cutout Circle Properties

    const CIRCLE_RADIUS = dims.width * (Device.deviceType === Device.DeviceType.TABLET ? 0.05 : 0.1); // Adjusted for better cutout
    const CIRCLE_CENTER_X = wWidth / 2; // Perfectly centered
    const CIRCLE_CENTER_Y = dims.width * (Device.deviceType === Device.DeviceType.TABLET ? 0.01 : 0.02); // Move cutout **UP**

    // Upper Corner Radius
    const UPPER_CORNER_RADIUS = dims.width * 0.05; // Adjust for smoother edges

    // Create the line path generator
    const lineGenerator = line<{ x: number; y: number }>()
        .x((d) => d.x)
        .y((d) => d.y)
        .curve(curveBasis);

    const d = useMemo(() => {
        return `
      M 0 ${UPPER_CORNER_RADIUS} 
      Q 0 0 ${UPPER_CORNER_RADIUS} 0 
      L ${wWidth - UPPER_CORNER_RADIUS} 0 
      Q ${wWidth} 0 ${wWidth} ${UPPER_CORNER_RADIUS} 
      L ${wWidth} ${height} 
      L 0 ${height} 
      Z
    `;
    }, [wWidth, height]);

    return (
        <Svg style={[style, styles.base]} width={wWidth} height={height}>
            <Defs>
                <LinearGradient id="gradientId" x1="0" y1="0" x2="1" y2="0">
                    <Stop offset="0%" stopColor={color}/>
                    <Stop offset="50%" stopColor={color}/>
                    <Stop offset="100%" stopColor={color}/>
                </LinearGradient>
                <ClipPath id="tabClipPath">
                    <Path
                        d={d}
                    />
                    <Circle cx={CIRCLE_CENTER_X} cy={CIRCLE_CENTER_Y} r={CIRCLE_RADIUS}/>
                </ClipPath>
            </Defs>
            <Path
                fill="url(#gradientId)"
                d={d}
                clipPath="url(#tabClipPath)"
            />
        </Svg>
    );
};

const styles = StyleSheet.create({
    base: {
        shadowColor: COLORS.black,
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.3,
        shadowRadius: 5
    },
});

export default TabShape;
