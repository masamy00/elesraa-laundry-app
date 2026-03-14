import {createStackNavigator} from "@react-navigation/stack";
import NewRequestScreen from "@/screens/NewRequestScreen";
import NewAddressScreen from "@/screens/NewAddressScreen";
import React from "react";
import MapScreen from "@/components/Map/MapScreen";
import {useTranslation} from "react-i18next";

export type RequestStackParamList = {
    AddRequest: undefined;
    NewAddress: undefined;
    Map: undefined;
}
const RequestStackNavigator = createStackNavigator<RequestStackParamList>();

const RequestStack = () => {

    const {t, i18n} = useTranslation();
    return (
        <RequestStackNavigator.Navigator screenOptions={{
            headerLeft: undefined, // Ensures only the back button is shown
        }}>
            <RequestStackNavigator.Screen name="AddRequest" component={NewRequestScreen}
                                          options={{title: "Add Request", headerShown: false}}/>
            <RequestStackNavigator.Screen name="NewAddress" component={NewAddressScreen}
                                          options={{title: t('addNewAddress'), headerBackTitle: ""}}/>
            <RequestStackNavigator.Screen name="Map" component={MapScreen}
                                          options={{title: "Map", headerBackTitle: ""}}/>
        </RequestStackNavigator.Navigator>
    );
};

export default RequestStack;