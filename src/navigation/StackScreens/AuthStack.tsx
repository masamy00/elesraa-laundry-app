import LoginScreen from "@/screens/LoginScreen";
import { createStackNavigator } from "@react-navigation/stack";
import React from "react";
import SignupStack from "./SignupStack";
import ResetPasswordStack from "./ResetPasswordStack";

export type AuthStackParamList = {
    Login: undefined;
    Signup: undefined;
    Reset: undefined;
    Main: undefined; // Added "Main" to the type definition
};
const AuthStackNavigator = createStackNavigator<AuthStackParamList>();

const AuthStack = () => {
  return (
    <AuthStackNavigator.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >

      <AuthStackNavigator.Screen name="Login" component={LoginScreen} />
      <AuthStackNavigator.Screen name="Signup" component={SignupStack} />
      <AuthStackNavigator.Screen name="Reset" component={ResetPasswordStack} />
    </AuthStackNavigator.Navigator>
  );
};

export default AuthStack;
