import React, {useState} from "react";
import {
    View,
    Text,
    StyleSheet,
    Pressable,
    Linking,
    LayoutAnimation,
    Image,
} from "react-native";
import {RequestDetails, StatusEnum} from "@/types";
import {useTranslation} from "react-i18next";
import Icon from "react-native-vector-icons/Ionicons";
import {
    getStatusColor,
    getStatusString,
    statusOptions,
} from "@/utils/requestStatus";
import {COLORS, SPACING} from "@/theme";
import {getDeviceDetails} from "@/utils/deviceDetails";
import {formatDate} from "@/utils/date";
import ButtonWT from "@/components/ButtonWT";
import {useUpdateRequestMutation} from "@/services/request";
import StatusPicker from "./StatusPicker";
import imageMap from "@/images";
import * as Device from "expo-device";

interface StaffRequestTileProps {
    request: RequestDetails;
}

const StaffRequestTile: React.FC<StaffRequestTileProps> = ({request}) => {
    const [item, setItem] = useState<RequestDetails>(request);
    const [updateRequest, {isLoading}] = useUpdateRequestMutation();
    const [isExpanded, setIsExpanded] = useState<boolean>(false);
    const {t, i18n} = useTranslation();
    const handleStatusChange = (value: string | null) => {
        setItem((prev) => ({
            ...prev,
            status: value as StatusEnum,
        }));
    };
    const toggleExpand = () => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setIsExpanded((prev) => !prev);
    };
    const handleClick = async () => {
        try {
            await updateRequest({
                request_id: item.id,
                request_status: item.status,
            }).unwrap();
            setIsExpanded(false);
        } catch (err) {
            console.error("Update failed:", err);
        }
    };
    return (
        <View
            style={[
                styles.tile,
                {
                    direction: i18n.language === "en" ? "ltr" : "rtl",
                },
            ]}
        >
            <Image source={imageMap[request.status]} style={styles.image}/>
            <View
                style={{
                    flex: 1,
                    flexDirection: "column",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                }}
            >
                <View style={{flexGrow: 1, gap: SPACING.s}}>
                    <View
                        style={{
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "center",
                            width: "100%",
                        }}
                    >
                        <View>
                            <View style={styles.infoContainer}>
                                <Text style={[styles.title]}>{t("client")}:</Text>
                                <Text style={[styles.title, {fontWeight: "bold"}]}>
                                    {item.user.first_name} {item.user.last_name}
                                </Text>
                            </View>
                            <View style={styles.infoContainer}>
                                <Text style={[styles.title]}>{t("requestNo")}:</Text>
                                <Text style={[styles.title]}>{item.request_no}</Text>
                            </View>
                        </View>
                        {isExpanded && (
                            <Pressable
                                accessibilityRole="button"
                                onPress={() => Linking.openURL(item.address.location_url)}
                            >
                                <Icon
                                    name={"location-outline"}
                                    style={{color: COLORS.primary}}
                                    size={30}
                                />
                            </Pressable>
                        )}
                    </View>
                    {isExpanded && (
                        <>
                            <Text
                                style={[
                                    {
                                        fontSize: dims.width * 0.045,
                                        textAlign: "left",
                                    },
                                ]}
                            >
                                {`${t("lastUpdate")}: ${formatDate(
                                    request.updated_at,
                                    i18n.language === "en" ? "en-US" : "ar-AR"
                                )}`}
                            </Text>
                        </>
                    )}
                    <View style={styles.infoContainer}>
                        <Text style={[styles.title]}>{t("status")}</Text>
                        {isExpanded &&
                        ![StatusEnum.cancelled, StatusEnum.delivered].includes(
                            request.status
                        ) ? (
                            <StatusPicker
                                status={item.status}
                                onStatusChange={(value) => handleStatusChange(value)}
                                options={statusOptions}
                            />
                        ) : (
                            <Text
                                style={[styles.title, {color: getStatusColor(item.status)}]}
                            >
                                {t(getStatusString(request.status))}
                            </Text>
                        )}
                    </View>
                    <Text style={{textAlign: "left", color: COLORS.gray}}>
                        {`${t("requested")}: ${formatDate(
                            request.created_at,
                            i18n.language === "en" ? "en-US" : "ar-AR"
                        )}`}
                    </Text>
                    {isExpanded && (
                        <View
                            style={{
                                width: "100%",
                                flexDirection: "row",
                                justifyContent: "center",
                            }}
                        >
                            <ButtonWT
                                text={t("save")}
                                icon={"save-outline"}
                                btnStyle={{width: "100%"}}
                                onPress={handleClick}
                            />
                        </View>
                    )}
                </View>
                {![StatusEnum.cancelled, StatusEnum.delivered].includes(
                    request.status
                ) && (
                    <Pressable
                        onPress={toggleExpand}
                        style={{
                            width: "100%",
                            flexDirection: "row",
                            justifyContent: "center",
                            alignItems: "center",
                        }}
                    >
                        <Icon
                            name={isExpanded ? "chevron-up-outline" : "chevron-down-outline"}
                            size={20}
                            style={{
                                color: COLORS.primary,
                                padding: SPACING.s,
                                top: 10,
                                left: -10,
                            }}
                        />
                    </Pressable>
                )}
            </View>
        </View>
    );
};

const dims = getDeviceDetails().dimensions;
const styles = StyleSheet.create({
    tile: {
        width: "100%",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: SPACING.m,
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
        fontSize:
            Device.deviceType === Device.DeviceType.TABLET
                ? dims.width * 0.02
                : dims.width * 0.045,
        textAlign: "left",
    },
    pending: {
        color: "#eaae30",
    },
    infoContainer: {
        flexDirection: "row",
        justifyContent: "flex-start",
        alignItems: "center",
        gap: SPACING.s,
        width: "100%",
    },
});

export default StaffRequestTile;
