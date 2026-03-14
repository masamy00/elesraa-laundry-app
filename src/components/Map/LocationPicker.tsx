import React from "react";
import {StyleSheet, View, Image, Text, Alert} from "react-native";
import ButtonWT from "@/components/ButtonWT";
import {COLORS, FONTS, SPACING} from "@/theme";
import {getDeviceDetails} from "@/utils/deviceDetails";
import {getCurrentLocation, getMapPreview} from "@/utils/location";
import {useNavigation} from "@react-navigation/native";
import {useLoc} from "@/context/LocationContext";
import {useTranslation} from "react-i18next";

interface Props {
}

const LocationPicker: React.FC<Props> = () => {
    const {t} = useTranslation();
    const {pickedLocation, pickedAddress, updateLocation} = useLoc()
    const navigation = useNavigation();


    const getLocationHandler = async () => {
        getCurrentLocation().then((data) => {
            updateLocation(data.coords.latitude, data.coords.longitude);
            console.log("Picked Location => ", pickedLocation)
        }).catch((e) => {
            if (e.message === "Permission Denied") {
                Alert.alert("Permission Denied", "Please enable location permissions.");
                return;
            }
            Alert.alert("Location Error", "Failed to get current location.");
        });
    };

    const pickOnMapHandler = async () => {
        // @ts-ignore
        navigation.navigate("Map");
    };

    return (
        <View style={styles.container}>
            <View>
                {(pickedLocation) && <View style={styles.mapPreview}>
                    <Image
                        source={{uri: getMapPreview(pickedLocation.latitude, pickedLocation.longitude)}}
                        style={styles.mapPreviewImage}
                    />
                </View>}
                {pickedAddress && <Text style={{
                    backgroundColor: COLORS.lightGray,
                    width: '100%',
                    fontSize: FONTS.size.s
                }}>{pickedAddress}</Text>}
            </View>
            <View style={styles.actions}>
                <ButtonWT text={t("locateUser")} btnStyle={{width: dims.width * 0.4}}
                          textStyle={{fontSize: FONTS.size.s}}
                          icon={"locate"} onPress={getLocationHandler}/>
                <ButtonWT text={t("pickOnMap")} btnStyle={{width: dims.width * 0.4}}
                          textStyle={{fontSize: FONTS.size.s}}
                          icon={"location-outline"} onPress={pickOnMapHandler}/>
            </View>
        </View>
    );
};

const dims = getDeviceDetails().dimensions;

const styles = StyleSheet.create({
    container: {
        width: '100%',
        gap: SPACING.s
    },
    mapPreview: {
        width: '100%',
        height: dims.height * 0.15,
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: SPACING.s
    },
    mapPreviewImage: {
        width: '100%',
        height: '100%',
        resizeMode: "cover"
    },
    actions: {
        width: '100%',
        flexDirection: "row",
        justifyContent: "center",
        gap: SPACING.m,
    }
});

export default LocationPicker;
