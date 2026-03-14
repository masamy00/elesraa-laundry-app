import React, {useEffect} from "react";
import {Alert, FlatList, Linking, Pressable, StyleSheet, Text, View,} from "react-native";
import globalStyles from "@/styles";
import {COLORS, FONTS, SPACING} from "@/theme";
import BackgroundWrapper from "@/components/BackgroundWrapper";
import {AppDispatch, RootState} from "@/store";
import {useDispatch, useSelector} from "react-redux";
import Icon from "react-native-vector-icons/Ionicons";
import {getDeviceDetails} from "@/utils/deviceDetails";
import {useDeleteAddressMutation, useGetAddressQuery,} from "@/services/address";
import LoadingOverlay from "@/components/LoadingOverlay";
import {useTranslation} from "react-i18next";
import AddAddressButton from "@/components/AddAddressButton";
import {useDeleteUserMutation} from "@/services/auth";
import {logout} from "@/store/slices/User";
import {useNavigation} from "@react-navigation/native";
import {StackScreenProps} from "@react-navigation/stack";
import {ProfileStackParamList} from "@/navigation/StackScreens/ProfileStack";
import {useHeaderVisibility} from "@/hooks/useHeaderVisibility";

type Props = StackScreenProps<ProfileStackParamList, "User Profile">;
const ProfileScreen: React.FC<Props> = () => {
    const navigator = useNavigation();
    const [deleteAcc] = useDeleteUserMutation();
    const dispatch: AppDispatch = useDispatch();
    const {t, i18n} = useTranslation();
    const {lang} = useSelector((state: RootState) => state.lang);
    const {
        data: addressData,
        isLoading: isFetchLoading,
        refetch,
    } = useGetAddressQuery(lang, {refetchOnMountOrArgChange: true});
    const [deleteAddress, {isLoading: isDeleteLoading}] =
        useDeleteAddressMutation();
    const isLoading = isFetchLoading || isDeleteLoading;
    const {userId, firstName, lastName, phone} = useSelector(
        (state: RootState) => state.user
    );

    const {setVisible: setHeaderVisible} = useHeaderVisibility();
    const scrollOffset = React.useRef(0);

    const handleScroll = (event: any) => {
        const currentOffset = event.nativeEvent.contentOffset.y;
        const direction = currentOffset > scrollOffset.current ? 'down' : 'up';
        if (Math.abs(currentOffset - scrollOffset.current) > 10) { // threshold to avoid flicker
            setHeaderVisible(direction !== 'down');
        }
        scrollOffset.current = currentOffset;
    };
    const handleDeleteAddress = async (id?: number) => {
        Alert.alert(
            t("confirmDelete"), // Title of the alert
            t("confirmDeleteMessage"), // Message of the alert
            [
                {
                    text: t("cancel"),
                    style: "cancel",
                },
                {
                    text: t("delete"),
                    style: "destructive",
                    onPress: async () => {
                        if (id) {
                            const result = await deleteAddress(id);
                            if (result.error) {
                                Alert.alert(t("error"), t("addressDeleteError"));
                            }
                        }
                    },
                },
            ]
        );
    };

    const handleDeleteUser = () => {
        Alert.alert(
            t("confirmDelete"), // Title of the alert
            t("deleteUserMessage"), // Message of the alert
            [
                {
                    text: t("cancel"),
                    style: "cancel",
                },
                {
                    text: t("delete"),
                    style: "destructive",
                    onPress: async () => {
                        await deleteAcc({});
                        dispatch(logout());
                        Alert.alert(t("success"), t("deleteUserSuccess"));
                    },
                },
            ]
        );
    };
    useEffect(() => {
        return navigator.addListener("focus", () => {
            refetch();
        });
    }, [navigator]);
    return (
        <BackgroundWrapper>
            <View style={[globalStyles.tabContainer, styles.screen]}>
                {userId && (
                    <View
                        style={{
                            width: "100%",
                            justifyContent: "center",
                            alignItems: "center",
                            marginBottom: SPACING.m,
                        }}
                    >
                        <Icon
                            name="person-circle-outline"
                            size={100}
                            color={COLORS.primary}
                        />
                        <Text style={{fontSize: FONTS.size.xl, fontWeight: "bold"}}>
                            {firstName} {lastName}
                        </Text>
                        <Text style={{fontSize: FONTS.size.l}}>{phone}</Text>
                        <Pressable onPress={handleDeleteUser} style={styles.deleteAcc}>
                            <Text
                                style={[
                                    styles.link,
                                    {textAlign: i18n.language === "en" ? "left" : "right"},
                                ]}
                            >
                                {t("deleteUser")}
                            </Text>
                        </Pressable>
                    </View>
                )}
                {addressData && addressData.length > 0 && (
                    <View style={styles.content}>
                        <View
                            style={{
                                width: "100%",
                                paddingHorizontal: SPACING.m,
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignItems: "center",
                                direction: lang !== "en" ? "rtl" : "ltr",
                                marginBottom: SPACING.m,
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: FONTS.size.l,
                                    fontWeight: "bold",
                                    textAlign: "left",
                                }}
                            >
                                {t("savedAddress")}
                            </Text>
                            <AddAddressButton/>
                        </View>
                        <FlatList
                            data={addressData}
                            contentContainerStyle={{
                                gap: SPACING.m,
                                paddingHorizontal: SPACING.s,
                            }}
                            onScroll={handleScroll}
                            scrollEventThrottle={16}
                            keyExtractor={(item) => String(item.id)}
                            renderItem={({item}) => (
                                <View style={[styles.tile]}>
                                    <Pressable
                                        accessibilityRole="button"
                                        onPress={() => Linking.openURL(item.location_url!)}
                                    >
                                        <Icon name={"location-outline"} color={COLORS.primary} size={40}/>
                                    </Pressable>
                                    <View style={{flex: 1, paddingHorizontal: SPACING.s}}>
                                        <Text style={styles.title}>{item.name}</Text>
                                        <Text
                                            style={styles.subtitle}>{`${item.building}, ${item.floor}, ${item.apartment_no}`}</Text>
                                    </View>
                                    <Pressable
                                        onPress={() => handleDeleteAddress(item.id)}
                                        accessibilityRole="button"
                                    >
                                        <Icon
                                            name={"trash-outline"}
                                            style={{color: COLORS.error}}
                                            size={30}
                                        />
                                    </Pressable>
                                </View>
                            )}
                        />
                    </View>
                )}
                {isLoading && <LoadingOverlay/>}
            </View>
        </BackgroundWrapper>
    );
};
const dims = getDeviceDetails().dimensions;
const styles = StyleSheet.create({
    screen: {
        paddingTop: dims.height * 0.07,
        paddingHorizontal: dims.width * 0.05,
    },
    text: {
        fontSize: FONTS.size.m,
    },
    content: {
        width: "100%",
        height: dims.height * 0.65,
        justifyContent: "center",
        alignItems: "flex-start",
        marginVertical: SPACING.l,
    },
    tile: {
        width: "100%",
        flexDirection: "row",
        padding: SPACING.m,
        justifyContent: "space-between",
        alignItems: "center",
        gap: SPACING.s,
        backgroundColor: COLORS.background,
        borderRadius: SPACING.m,
        borderWidth: 1,
        borderColor: COLORS.lightGray,
    },
    image: {
        width: 40,
        height: 40,
        borderRadius: SPACING.s,
    },
    title: {
        flex: 1,
        fontSize: dims.width * 0.05,
        textAlign: "left",
    },
    subtitle: {
        color: COLORS.gray,
        fontSize: dims.width * 0.04,
        textAlign: "left",
    },
    link: {
        color: COLORS.error,
        marginTop: SPACING.s,
        fontSize: FONTS.size.s,
        textDecorationLine: "underline",
    },
    deleteAcc: {
        width: "100%",
        alignItems: "center",
    },
});

export default ProfileScreen;
