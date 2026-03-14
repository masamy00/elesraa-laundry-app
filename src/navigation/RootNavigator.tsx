import React, {useEffect} from "react";
import {AppDispatch} from "@/store";
import {useDispatch} from "react-redux";
import {fetchLocation} from "@/store/slices/Location";
import {createStackNavigator} from "@react-navigation/stack";
import AuthStack from "./StackScreens/AuthStack";
import {NavigationContainer} from "@react-navigation/native";
import AppStack from "./StackScreens/AppStack";
import {navigationRef} from "@/utils/navigation";

const RootStack = createStackNavigator();

const RootNavigator: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();

    useEffect(() => {
        dispatch(fetchLocation());
    }, [dispatch]);
    return (
        <NavigationContainer ref={navigationRef}>
            <RootStack.Navigator
                screenOptions={{
                    headerShown: false,
                }}
            >
                <RootStack.Screen name="Main" component={AppStack}/>
                <RootStack.Screen name="Auth" component={AuthStack}/>
            </RootStack.Navigator>
        </NavigationContainer>
    );
};

export default RootNavigator;
