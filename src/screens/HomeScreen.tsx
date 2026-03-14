import {
    View,
    StyleSheet,
    Text,
    Image,
    Pressable,
    Linking,
    ScrollView,
} from "react-native";
import React from "react";
import {COLORS, FONTS, SHADOWS, SPACING} from "@/theme";
import {getDeviceDetails} from "@/utils/deviceDetails";
import BackgroundWrapper from "@/components/BackgroundWrapper";
import {StackScreenProps} from "@react-navigation/stack";
import {useGetCategoriesQuery} from "@/services/category";
import {useSelector} from "react-redux";
import {RootState} from "@/store";
import LoadingOverlay from "@/components/LoadingOverlay";
import imageMap from "@/images";
import * as Device from "expo-device";
import {useTranslation} from "react-i18next";
import {HomeStackParams} from "@/navigation/StackScreens/HomeStack";
import config from "@/constants";

type Props = StackScreenProps<HomeStackParams, "Landing">;

const HomeScreen: React.FC<Props> = ({navigation}) => {
    const {t} = useTranslation();
    const {lang} = useSelector((state: RootState) => state.lang);
    const {firstName} = useSelector((state: RootState) => state.user);
    const {data, isLoading} = useGetCategoriesQuery(lang, {
        refetchOnMountOrArgChange: true,
    });
    if (isLoading) {
        return <LoadingOverlay/>;
    }
    return (
        <BackgroundWrapper>
            <ScrollView style={{
                paddingTop: dims.height * 0.06,
                paddingHorizontal: dims.width * 0.05,
            }} contentContainerStyle={styles.gridContainer}>
                {firstName && (
                    <Text
                        style={{
                            fontSize: FONTS.size.xl,
                            fontWeight: "bold",
                            paddingBottom: 4,
                            color: COLORS.primary,
                            marginBottom: SPACING.s,
                            textAlign: lang === "en" ? "left" : "right",
                        }}
                    >
                        {t("welcome")}, {firstName}
                    </Text>
                )}
                <Text
                    style={{
                        fontSize: FONTS.size.l,
                        fontWeight: "bold",
                        paddingBottom: 4,
                        marginBottom: SPACING.s,
                        textAlign: lang === "en" ? "left" : "right",
                    }}
                >
                    {t("ourServices")}
                </Text>
                <View
                    style={{
                        flexDirection: "row",
                        justifyContent: "space-evenly",
                        alignItems: "center",
                        gap: SPACING.m,
                        flexWrap: "wrap",
                    }}
                >
                    {data &&
                        data.map((item) => (
                            <Pressable
                                key={item.id}
                                style={{
                                    alignItems: "center",
                                }}
                                onPress={() => navigation.navigate("Menu", {category: item})}
                            >
                                <View style={[styles.iosShadow, styles.imgContainer]}>
                                    <Image source={imageMap[item.icon]} style={styles.image}/>
                                </View>
                                <Text style={{fontSize: FONTS.size.m}}>{item.name}</Text>
                            </Pressable>
                        ))}
                </View>
            </ScrollView>
            <Pressable
                style={styles.waBtn}
                onPress={() => Linking.openURL(config.whatsappLink)}
            >
                <Image source={imageMap.whatsapp} style={styles.image}/>
            </Pressable>
        </BackgroundWrapper>
    );
};

const dims = getDeviceDetails().dimensions;
const styles = StyleSheet.create({
    gridContainer: {
        flexDirection: "column",
        justifyContent: "flex-start",
        gap: SPACING.m,
    },
    iosShadow: {
        ...SHADOWS.s,
    },
    waBtn: {
        position: "absolute",
        bottom: Device.deviceType === Device.DeviceType.TABLET
            ? "10%"
            : "15%",
        right: Device.deviceType === Device.DeviceType.TABLET
            ? "2%"
            : "5%",
    },
    image: {
        width:
            Device.deviceType === Device.DeviceType.TABLET
                ? dims.width * 0.06
                : dims.width * 0.12,
        height:
            Device.deviceType === Device.DeviceType.TABLET
                ? dims.width * 0.06
                : dims.width * 0.12,
        ...SHADOWS.s,
    },
    imgContainer: {
        padding:
            Device.deviceType === Device.DeviceType.TABLET
                ? dims.width * 0.01
                : dims.width * 0.04,
        borderRadius: 100,
        backgroundColor: COLORS.white,
        marginBottom: SPACING.s,
    },
    content: {
        paddingBottom: dims.height * 0.46,
        margin: SPACING.s,
    },

    buttonText: {
        color: "white",
        fontSize: 16,
    },
    fadeEffect: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 70,
        zIndex: 1,
    },
});

export default HomeScreen;
