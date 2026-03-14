import React, {useEffect, useLayoutEffect, useState} from "react";
import {
    Alert,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    TouchableWithoutFeedback,
    Text,
    View,
} from "react-native";
import {StackScreenProps} from "@react-navigation/stack";
import LocationPicker from "@/components/Map/LocationPicker";
import {COLORS, SPACING} from "@/theme";
import Input from "@/components/Input";
import ButtonWT from "@/components/ButtonWT";
import globalStyles from "@/styles";
import BackgroundWrapper from "@/components/BackgroundWrapper";
import {getDeviceDetails} from "@/utils/deviceDetails";
import {AddressData} from "@/types";
import {validateAddressForm} from "@/utils/validations";
import {generateLocationUrl} from "@/utils/location";
import {useTranslation} from "react-i18next";
import {useLoc} from "@/context/LocationContext";
import LoadingOverlay from "@/components/LoadingOverlay";
import {useAddAddressMutation} from "@/services/address";
import {RequestStackParamList} from "@/navigation/StackScreens/RequestStack";


type Props = StackScreenProps<RequestStackParamList, "NewAddress">;

const NewAddressScreen: React.FC<Props> = ({navigation}) => {
    const {t, i18n} = useTranslation();
    const {pickedLocation} = useLoc();
    const [addAddress, {isLoading}] = useAddAddressMutation();
    const [formData, setFormData] = useState<AddressData>({
        name: "",
        location_url: "",
        area: "",
        building: "",
        floor: "",
        apartment_no: "",
    });
    const [errors, setErrors] = useState<AddressData>();
    const saveAddress = async () => {
        try {
            Keyboard.dismiss();
            const err = validateAddressForm(formData);
            // Use pickedLocation if available, otherwise get current location
            let locationUrl = formData.location_url;
            if (pickedLocation) {
                locationUrl = generateLocationUrl(pickedLocation.latitude, pickedLocation.longitude);
                console.log("Picked Location => ", pickedLocation)
            } else {
                // Try to get current location if not picked
                const getCurrentLocation = async () => {
                    return new Promise<{ latitude: number; longitude: number }>((resolve, reject) => {
                        navigator.geolocation.getCurrentPosition(
                            (position) => {
                                resolve({
                                    latitude: position.coords.latitude,
                                    longitude: position.coords.longitude,
                                });
                            },
                            (error) => reject(error),
                            {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000}
                        );
                    });
                };
                try {
                    const currentLoc = await getCurrentLocation();
                    locationUrl = generateLocationUrl(currentLoc.latitude, currentLoc.longitude);
                } catch (e) {
                    alert("Please, Pick Location First!");
                }
            }
            if (err) {
                setErrors(err);
                return;
            }
            await addAddress({...formData, location_url: locationUrl});
            navigation.goBack();
        } catch (error: any) {
            Alert.alert(error.message);
        }
    };

    const handleTextChange = (key: keyof AddressData) => {
        return (text: string) => {
            setFormData((prev) => ({...prev, [key]: text}));
            setErrors((prev) => ({...prev, [key]: undefined}));
        };
    };
    useLayoutEffect(() => {
        navigation.setOptions({
            headerRight: ({tintColor}) => (
                <ButtonWT
                    onPress={saveAddress}
                    icon={"save-outline"}
                    iconStyle={{color: tintColor}}
                    style={{
                        backgroundColor: "transparent",
                        padding: 0,
                        marginRight: 10,
                    }}
                />
            ),
        });
    }, [navigation, saveAddress]);
    useEffect(() => {
        if (pickedLocation) {
            handleTextChange("location_url")(
                generateLocationUrl(pickedLocation.latitude, pickedLocation.longitude)
            );
        }
    }, []);
    return (
        <BackgroundWrapper>
            <View
                style={[
                    globalStyles.container,
                    styles.safeContainer,
                    i18n.language !== "en" && {
                        flexDirection: "row-reverse",
                        direction: "rtl",
                    },
                ]}
            >
                <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
                    <KeyboardAvoidingView
                        behavior={Platform.OS === "ios" ? "padding" : "height"}
                    >
                        <ScrollView contentContainerStyle={styles.container}>
                            <LocationPicker/>
                            {errors?.location_url === "fieldIsRequired" &&
                                <Text style={{color: COLORS.error, fontWeight: "bold"}}>You have to pick
                                    location</Text>}
                            <Input
                                placeholder={t("inputLocationName")}
                                onChangeText={handleTextChange("name")}
                                errorText={errors?.name ? t(errors.name) : undefined}
                            />
                            <Input
                                placeholder={t("inputBuilding")}
                                onChangeText={handleTextChange("building")}
                                errorText={errors?.building ? t(errors.building) : undefined}
                            />
                            <View
                                style={{
                                    flexDirection: "row",
                                    justifyContent: "center",
                                    gap: SPACING.m,
                                    width: "100%",
                                }}
                            >
                                <Input
                                    style={{width: dims.width * 0.43}}
                                    placeholder={t("inputFloor")}
                                    keyboardType={"numeric"}
                                    onChangeText={handleTextChange("floor")}
                                    errorText={errors?.floor ? t(errors.floor) : undefined}
                                />
                                <Input
                                    style={{width: dims.width * 0.43}}
                                    placeholder={t("inputApartmentNo")}
                                    keyboardType={"numeric"}
                                    onChangeText={handleTextChange("apartment_no")}
                                    errorText={
                                        errors?.apartment_no ? t(errors.apartment_no) : undefined
                                    }
                                />
                            </View>
                        </ScrollView>
                    </KeyboardAvoidingView>
                </TouchableWithoutFeedback>
                {isLoading && <LoadingOverlay/>}
            </View>
        </BackgroundWrapper>
    );
};
const dims = getDeviceDetails().dimensions;
const styles = StyleSheet.create({
    safeContainer: {
        width: "100%",
        padding: SPACING.m,
    },
    container: {
        justifyContent: "flex-start",
        alignItems: "center",
        gap: SPACING.m,
    },
});
export default NewAddressScreen;
