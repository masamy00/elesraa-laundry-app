import React from "react";
import {
    View,
    Text,
    Modal,
    TouchableOpacity,
    Platform,
    StyleSheet,
    Pressable,
} from "react-native";
import {Picker} from "@react-native-picker/picker";
import {COLORS, SPACING} from "@/theme";
import {getDeviceDetails} from "@/utils/deviceDetails";
import {getStatusColor, getStatusString} from "@/utils/requestStatus";
import {StatusEnum} from "@/types";
import {useTranslation} from "react-i18next";

interface StatusPickerProps {
    status: StatusEnum;
    onStatusChange: (value: string | null) => void;
    options: { label: string; value: string }[];
}

const StatusPicker: React.FC<StatusPickerProps> = ({
                                                       status,
                                                       onStatusChange,
                                                       options,
                                                   }) => {
        const [isModalVisible, setIsModalVisible] = React.useState(false);
        const {t} = useTranslation();

        return Platform.OS === "ios" ? (
            <>
                <Pressable
                    onPress={() => setIsModalVisible(true)}
                    style={{
                        width: dims.width * 0.55,
                        borderWidth: 1,
                        padding: dims.width * 0.02,
                        borderRadius: SPACING.s,
                        borderColor: COLORS.gray,
                    }}
                >
                    <Text style={[styles.title, {color: getStatusColor(status)}]}>
                        {t(getStatusString(status))}
                    </Text>
                </Pressable>
                <Modal
                    visible={isModalVisible}
                    transparent={true}
                    animationType="slide"
                    onRequestClose={() => setIsModalVisible(false)}
                >
                    <TouchableOpacity
                        style={{flex: 1, backgroundColor: "rgba(0,0,0,0.5)"}}
                        activeOpacity={1}
                        onPressOut={() => setIsModalVisible(false)}
                    >
                        <View style={{flex: 1, justifyContent: "flex-end"}}>
                            <View
                                style={{backgroundColor: COLORS.background, padding: SPACING.m}}
                            >
                                <Picker
                                    selectedValue={status}
                                    onValueChange={(value) => {
                                        onStatusChange(value);
                                        setIsModalVisible(false);
                                    }}
<<<<<<< HEAD
                                    style={{width: "100%", color: COLORS.black}}
=======
                                    style={{width: "100%"}}
>>>>>>> origin/main
                                >
                                    {options.map((option) => (
                                        <Picker.Item
                                            key={option.value}
                                            label={t(option.label)}
                                            value={option.value}
<<<<<<< HEAD
                                            color={COLORS.black}
=======
>>>>>>> origin/main
                                        />
                                    ))}
                                </Picker>
                            </View>
                        </View>
                    </TouchableOpacity>
                </Modal>
            </>
        ) : (
            <View style={{
                borderRadius: SPACING.m,
                borderColor: COLORS.gray,
                borderWidth: 1,
                backgroundColor: COLORS.background,
                overflow: 'hidden', // ensures borderRadius is applied
            }}>
                <Picker
                    selectedValue={status}
                    onValueChange={(value) => onStatusChange(value)}
                    style={{
                        width: dims.width * 0.55,
                        borderWidth: 1,
                        borderRadius: SPACING.s,
                        borderColor: COLORS.gray,
<<<<<<< HEAD
                        color: COLORS.black,
=======
>>>>>>> origin/main
                    }}
                >
                    {options.map((option) => (
                        <Picker.Item
                            key={option.value}
                            label={t(option.label)}
                            value={option.value}
<<<<<<< HEAD
                            color={COLORS.black}
=======
>>>>>>> origin/main
                        />
                    ))}
                </Picker>
            </View>
        )
            ;
    }
;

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
        fontSize: dims.width * 0.045,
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

export default StatusPicker;
