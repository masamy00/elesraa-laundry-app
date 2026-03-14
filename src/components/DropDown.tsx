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
import {useTranslation} from "react-i18next";

interface DropDownProps {
    value: string | null;
    onChange: (value: string | null) => void;
    options: { label: string; value: string }[];
    placeholder?: string;
    style?: any;
}

const DropDown: React.FC<DropDownProps> = ({
                                               value,
                                               onChange,
                                               options,
                                               placeholder = "Select an option",
                                               style,
                                           }) => {
    const [isModalVisible, setIsModalVisible] = React.useState(false);
    const {t} = useTranslation();
    const dims = getDeviceDetails().dimensions;

    return Platform.OS === "ios" ? (
        <>
            <Pressable
                onPress={() => setIsModalVisible(true)}
                style={[
                    {
                        width: dims.width * 0.9,
                        borderWidth: 1,
                        padding: dims.width * 0.02,
                        borderRadius: SPACING.s,
                        borderColor: COLORS.gray,
                        backgroundColor: COLORS.background,
                    },
                    style,
                ]}
            >
                <Text style={styles.selectedText}>
                    {options.find((opt) => opt.value === value)?.label || placeholder}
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
                                selectedValue={value}
                                onValueChange={(val) => {
                                    onChange(val);
                                    setIsModalVisible(false);
                                }}
<<<<<<< HEAD
                                style={{width: "100%", color: COLORS.black}}
=======
                                style={{width: "100%"}}
>>>>>>> origin/main
                            >
                                <Picker.Item
                                    style={{color: COLORS.gray}}
                                    key={-1}
                                    label={placeholder}
                                    value={-1}
<<<<<<< HEAD
                                    color={COLORS.gray}
=======
>>>>>>> origin/main
                                />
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
                selectedValue={value}
                onValueChange={(val) => onChange(val)}
                style={[
                    {
                        width: dims.width * 0.9,
                        padding: dims.width * 0.02,
                        borderRadius: SPACING.m,
<<<<<<< HEAD
                        color: COLORS.black,
=======
>>>>>>> origin/main
                    },
                    style,
                ]}
            >
                <Picker.Item
                    key={-1}
                    label={placeholder}
                    value={-1}
<<<<<<< HEAD
                    color={COLORS.gray}
=======
>>>>>>> origin/main
                />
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
    );
};

const dims = getDeviceDetails().dimensions;
const styles = StyleSheet.create({
    selectedText: {
        fontSize: dims.width * 0.045,
        textAlign: "left",
        color: COLORS.black,
        paddingVertical: 12,
        paddingHorizontal: 8,
    },
});

export default DropDown;
