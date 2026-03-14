import {createStackNavigator} from "@react-navigation/stack";
import React from "react";
import InsertPhoneScreenFactory from "@/screens/InsertPhoneScreen";
import OTPScreenFactory from "@/screens/OTPScreen";
import UserInfoScreen from "@/screens/UserInfoScreen";

export type SignUpStackParamList = {
    InsertPhone: undefined;
    OTP: { phone: string };
    UserInfo: undefined;
    Login: undefined; // Added Login to the type definition
};
const SignupStackNavigator = createStackNavigator<SignUpStackParamList>();

const SignupStack = () => (
    <SignupStackNavigator.Navigator screenOptions={{
        headerLeft: undefined,
        headerShown: false
    }}>
        <SignupStackNavigator.Screen name="InsertPhone" component={InsertPhoneScreenFactory(true)}
                                     options={{headerShown: false}}/>
        <SignupStackNavigator.Screen name="OTP" component={OTPScreenFactory(true)}
                                     options={{title: "Add New Address", headerBackTitle: ""}}/>
        <SignupStackNavigator.Screen name="UserInfo" component={UserInfoScreen}
                                     options={{title: "Map", headerBackTitle: ""}}/>
    </SignupStackNavigator.Navigator>
);

export default SignupStack;