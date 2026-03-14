import globalStyles from "@/styles";
import {StyleSheet, KeyboardAvoidingView, ScrollView} from "react-native";
import React from "react";
import {getDeviceDetails} from "@/utils/deviceDetails";

interface Props {
    children: React.ReactNode;
}

const AvoidKeyboardContainer: React.FC<Props> = ({children}) => {
    return (
        <ScrollView style={[globalStyles.overlay]} contentContainerStyle={styles.screen}>
            <KeyboardAvoidingView
                behavior="position"
            >{children}
            </KeyboardAvoidingView>
        </ScrollView>
    )
};

const dims = getDeviceDetails().dimensions;

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        width: dims.width,
        justifyContent: "center",
        alignItems: "center",
    },
})
export default AvoidKeyboardContainer;
