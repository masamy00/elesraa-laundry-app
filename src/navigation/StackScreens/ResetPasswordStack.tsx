import {createStackNavigator} from "@react-navigation/stack";
import React from "react";
import InsertPhoneScreenFactory from "@/screens/InsertPhoneScreen";
import OTPScreenFactory from "@/screens/OTPScreen";
import ResetPasswordScreen from "@/screens/ResetPasswordScreen";

export type OTPStackParamList = {
    InsertPhone: undefined;
    OTP: { phone: string };
    ResetPassword: { phone: string, resetToken: string };
    Login: undefined; // Added Login to the type definition
}

const ResetPasswordNavigator = createStackNavigator<OTPStackParamList>();

const ResetPasswordStack = () => (
    <ResetPasswordNavigator.Navigator screenOptions={{
        headerLeft: undefined,
        headerShown: false
    }}>
        <ResetPasswordNavigator.Screen name="InsertPhone" component={InsertPhoneScreenFactory(false)}
                                       options={{headerShown: false}}/>
        <ResetPasswordNavigator.Screen name="OTP" component={OTPScreenFactory(false)}
                                       options={{title: "ResetOTP", headerBackTitle: ""}}/>
        <ResetPasswordNavigator.Screen name="ResetPassword" component={ResetPasswordScreen}
                                       options={{title: "Reset", headerBackTitle: ""}}/>
    </ResetPasswordNavigator.Navigator>
);

export default ResetPasswordStack;