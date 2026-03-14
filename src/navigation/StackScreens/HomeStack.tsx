import {createStackNavigator} from "@react-navigation/stack";
import React from "react";
import HomeScreen from "@/screens/HomeScreen";
import PriceListScreen from "@/screens/PriceListScreen";
import {Category} from "@/types";

export type HomeStackParams = {
    Landing: undefined;
    Menu: { category: Category };
};

const HomeStackNavigator = createStackNavigator<HomeStackParams>();

const HomeStack = () => {

    return (
        <HomeStackNavigator.Navigator screenOptions={{
            headerLeft: undefined, // Ensures only the back button is shown
        }}>
            <HomeStackNavigator.Screen name="Landing" component={HomeScreen}
                                       options={{headerShown: false}}/>
            <HomeStackNavigator.Screen name="Menu" component={PriceListScreen}
                                       options={{headerShown: false, headerBackTitle: ""}}/>
        </HomeStackNavigator.Navigator>);
};



export default HomeStack;