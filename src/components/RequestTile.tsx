import React, { useCallback } from "react";
import { View, Text, StyleSheet, Pressable, Alert, Image } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { COLORS, SPACING } from "@/theme";
import { useDeleteRequestMutation } from "@/services/request";
import LoadingOverlay from "@/components/LoadingOverlay";
import { useTranslation } from "react-i18next";
import { getDeviceDetails } from "@/utils/deviceDetails";
import { RequestDetails, StatusEnum } from "@/types";
import { getStatusColor, getStatusString } from "@/utils/requestStatus";
import { formatDate } from "@/utils/date";
import imageMap from "@/images";
import * as Device from "expo-device";

interface RequestTileProps {
  request: RequestDetails;
}

const RequestTile: React.FC<RequestTileProps> = ({ request }) => {
  const { t, i18n } = useTranslation();
  const [deleteRequest, { isLoading }] = useDeleteRequestMutation();

  const handleDeleteRequest = useCallback(async (id?: number) => {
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
              await deleteRequest(id);
            }
          },
        },
      ]
    );
  }, []);
  if (isLoading) {
    return <LoadingOverlay />;
  }
  return (
    <View
      style={[
        styles.tile,
        { direction: i18n.language === "en" ? "ltr" : "rtl" },
      ]}
    >
      <Image source={imageMap[request.status]} style={styles.image} />
      <View
        style={{
          gap: SPACING.s,
          flexGrow: 1,
        }}
      >
        <Text
          style={[
            styles.title,
            request.status === StatusEnum.cancelled
              ? { textDecorationLine: "line-through" }
              : null,
          ]}
        >
          {request.request_no}
        </Text>

        <Text style={{ textAlign: "left" }}>
          {`${t("lastUpdate")}: ${formatDate(
              request.updated_at,
              i18n.language === "en" ? "en-US" : "ar-AR"
          )}`}
        </Text>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "flex-start",
            alignItems: "center",
            gap: SPACING.m,
          }}
        >
          <Text>{t("status")}</Text>
          <Text style={{ color: getStatusColor(request.status) }}>
            {t(getStatusString(request.status))}
          </Text>
        </View>
        <Text style={{textAlign: "left", color: COLORS.gray}}>
          {`${t("requested")}: ${formatDate(
              request.created_at,
              i18n.language === "en" ? "en-US" : "ar-AR"
          )}`}
        </Text>
      </View>

      {request.status === StatusEnum.pending && (
        <Pressable
          onPress={() => handleDeleteRequest(request.id)}
          accessibilityRole="button"
        >
          <Icon
            name={"trash-outline"}
            style={{ color: COLORS.error }}
            size={30}
          />
        </Pressable>
      )}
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
    flex: 1,
    fontSize:
      Device.deviceType === Device.DeviceType.TABLET
        ? dims.width * 0.02
        : dims.width * 0.05,
    fontWeight: "bold",
    textAlign: "left",
  },
  pending: {
    color: "#eaae30",
  },
});

export default RequestTile;
