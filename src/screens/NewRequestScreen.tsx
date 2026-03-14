import {StyleSheet, View, Text, Alert} from "react-native";
import React, {useEffect, useMemo, useState} from "react";
import globalStyles from "@/styles";
import {useTranslation} from "react-i18next";
import {FONTS, SPACING} from "@/theme";
import ButtonWT from "@/components/ButtonWT";
import DropDown from "@/components/DropDown";
import AddAddressButton from "@/components/AddAddressButton";
import {useSelector} from "react-redux";
import {RootState} from "@/store";
import BackgroundWrapper from "@/components/BackgroundWrapper";
import LoadingOverlay from "@/components/LoadingOverlay";
import {useGetAddressQuery} from "@/services/address";
import {useGetServicesQuery} from "@/services/service";
import {useAddRequestMutation} from "@/services/request";
import {getDeviceDetails} from "@/utils/deviceDetails";
import {useFocusEffect} from "@react-navigation/native";
import {RequestStackParamList} from "@/navigation/StackScreens/RequestStack";
import {StackScreenProps} from "@react-navigation/stack";

interface FormData {
    userId: number;
    addressId: number;
    serviceId: number;
}

type Props = StackScreenProps<RequestStackParamList, "AddRequest">;
const NewRequestScreen: React.FC<Props> = () => {
    const {lang} = useSelector((state: RootState) => state.lang);
    const {data: addressData, isLoading: isLoadingAddress} = useGetAddressQuery(
        lang,
        {refetchOnMountOrArgChange: true}
    );
    const {data: serviceData, isLoading: isLoadingService} =
        useGetServicesQuery(lang, {refetchOnMountOrArgChange: true});
    const [addRequest, {isLoading: isRequestLoading}] = useAddRequestMutation();
    const isLoading = isLoadingAddress || isLoadingService || isRequestLoading;
    const {t, i18n} = useTranslation();
    const {userId: storedUser} = useSelector((state: RootState) => state.user);
    const [formData, setFormData] = useState<FormData>({
        userId: -1,
        addressId: -1,
        serviceId: -1,
    });
    const addressOptions = useMemo(() => {
        if (!addressData || !Array.isArray(addressData)) return [];
        return (
            addressData.map((address) => ({
                label: address.name || "",
                value: String(address.id),
            })) || []
        );
    }, [addressData]);
    const serviceOptions = useMemo(() => {
        if (!serviceData || !Array.isArray(serviceData)) return [];
        return (
            serviceData.map((service) => ({
                label: service.name || "",
                value: String(service.id),
            })) || []
        );
    }, [serviceData]);

    const handleChangeAddress = (address: string | null) => {
        if (address && address !== "") {
            setFormData((prev) => ({
                ...prev,
                addressId: parseInt(address, 10) ?? -1,
            }));
        }
    };
    const handleChangeService = (service: string | null) => {
        if (service && service !== "") {
            setFormData((prev) => ({
                ...prev,
                serviceId: parseInt(service, 10) ?? -1,
            }));
        }
    };

    const submit = () => {
        if (formData.addressId === -1 || formData.serviceId === -1) {
            Alert.alert("Please select address and service");
            return;
        }
        addRequest({
            address_id: formData.addressId,
            service_id: formData.serviceId,
        }).then((res) => {
            if (res.error) {
                console.error(res.error);
            } else {
                Alert.alert(t("success"), t("successMessage"), [
                    {text: t("ok"), onPress: () => resetFormData()},
                ]);
            }
        });
    };

    const resetFormData = () => {
        setFormData({
            userId: -1,
            addressId: -1,
            serviceId: -1,
        });
    };

    useEffect(() => {
        if (storedUser) {
            setFormData((prev) => ({...prev, userId: storedUser}));
        }
    }, []);

    useFocusEffect(
        React.useCallback(() => {
            return () => resetFormData(); // Reset form data when leaving the screen
        }, [])
    );

    return (
        <BackgroundWrapper>
            <View style={[globalStyles.tabContainer, styles.screen]}>
                <Text
                    style={{
                        fontSize: FONTS.size.xl,
                        fontWeight: "bold",
                        paddingBottom: 10,
                        borderBottomWidth: 2,
                        marginBottom: SPACING.l,
                    }}
                >
                    {t("newRequest")}
                </Text>
                <DropDown
                    options={serviceOptions}
                    onChange={handleChangeService}
                    placeholder={t("selectService")}
                    value={formData.serviceId !== -1 ? String(formData.serviceId) : null} // Bind value to formData
                />
                <View
                    style={
                        {
                            width: "100%",
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "space-around",
                        }
                    }
                >
                    <DropDown
                        placeholder={t("selectAddress")}
                        options={addressOptions}
                        onChange={handleChangeAddress}
                        style={{width: dims.width * 0.7}}
                        value={
                            formData.addressId !== -1 ? String(formData.addressId) : null
                        } // Bind value to formData
                    />
                    <AddAddressButton/>
                </View>
                <ButtonWT
                    btnStyle={{width: "40%"}}
                    text={t("submit")}
                    onPress={submit}
                />
                {isLoading && <LoadingOverlay/>}
            </View>
        </BackgroundWrapper>
    );
};
const dims = getDeviceDetails().dimensions;
const styles = StyleSheet.create({
    screen: {
        flex: 1,
        paddingVertical: 1.5 * SPACING.xxl,
        paddingHorizontal: SPACING.l,
        flexDirection: "column",
        gap: SPACING.l,
        justifyContent: "flex-start",
        alignItems: "center",
    },
});

export default NewRequestScreen;