import {createStackNavigator} from "@react-navigation/stack";
import NewAddressScreen from "@/screens/NewAddressScreen";
import React from "react";
import MapScreen from "@/components/Map/MapScreen";
import {useTranslation} from "react-i18next";
import ProfileScreen from "@/screens/ProfileScreen";

export type ProfileStackParamList = {
    "User Profile": undefined;
    NewAddress: undefined;
    Map: undefined;
};
const ProfileStackNavigator = createStackNavigator<ProfileStackParamList>();

const ProfileStack = () => {

    const {t} = useTranslation();
    return (
        <ProfileStackNavigator.Navigator screenOptions={{
            headerLeft: undefined, // Ensures only the back button is shown
        }}>
            <ProfileStackNavigator.Screen name="User Profile" component={ProfileScreen}
                                          options={{title: "Add Request", headerShown: false}}/>
            <ProfileStackNavigator.Screen name="NewAddress" component={NewAddressScreen}
                                          options={{title: t('addNewAddress'), headerBackTitle: ""}}/>
            <ProfileStackNavigator.Screen name="Map" component={MapScreen}
                                          options={{title: "Map", headerBackTitle: ""}}/>
        </ProfileStackNavigator.Navigator>
    );
};

export default ProfileStack;
