import {Dimensions, Platform} from "react-native";

interface DeviceDetails {
    platform: string;
    dimensions: { width: number, height: number };
}

export const getDeviceDetails = (): DeviceDetails => {
    return {
        platform: Platform.OS,
        dimensions: {
            width: Dimensions.get('window').width,
            height: Dimensions.get('window').height,
        },
    };
};