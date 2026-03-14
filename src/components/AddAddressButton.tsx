import React, {useCallback} from "react";
import {COLORS} from "@/theme";
import {Pressable, StyleSheet, Text} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import {useNavigation} from "@react-navigation/native";
import {useTranslation} from "react-i18next";
import {getDeviceDetails} from "@/utils/deviceDetails";
import {useSelector} from "react-redux";
import {RootState} from "@/store";
import * as Device from "expo-device";

interface Props {
}

const AddAddressButton: React.FC<Props> = ({}) => {
    const {t} = useTranslation();
    const {lang} = useSelector((state: RootState) => state.lang);
    const navigation = useNavigation();

    const addNewAddress = useCallback(() => {
        // @ts-ignore
        navigation.navigate("NewAddress");
    }, [navigation]);
    return (<Pressable onPress={addNewAddress}
                       style={{flexDirection: "row", alignItems: "center", direction: lang !== "en" ? "rtl" : "ltr",}}>
        <Icon style={styles.content} name={"add"} size={
            Device.deviceType === Device.DeviceType.TABLET
                ? dims.width * 0.03
                : dims.width * 0.06}></Icon>
        <Text style={styles.text}>{t('add')}</Text>
    </Pressable>);
}
const dims = getDeviceDetails().dimensions;
const styles = StyleSheet.create({
        content: {
            color: COLORS.primary,
        },
        text: {
            fontSize: Device.deviceType === Device.DeviceType.TABLET
                ? dims.width * 0.02
                : dims.width * 0.05,
            color:
            COLORS.primary,
        }
    })
;
export default AddAddressButton;
