import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import AppTabBar from "@/components/AppTabBar";
import SettingsScreen from "@/screens/SettingsScreen";
import RequestStack from "@/navigation/StackScreens/RequestStack";
import ReqHistoryScreen from "@/screens/ReqHistoryScreen";
import ProfileStack from "@/navigation/StackScreens/ProfileStack";
import HomeStack from "@/navigation/StackScreens/HomeStack";

// Define tab navigator type
export type TabParamList = {
  Home: undefined;
  History: undefined;
  Search: undefined;
  Add: undefined;
  Settings: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

export default function AppStack() {
  return (
    <Tab.Navigator
      tabBar={(props) => <AppTabBar {...props} />}
      screenOptions={{
        tabBarHideOnKeyboard: true,
        headerShown: false,
      }}
    >
      <Tab.Screen name="Home" component={HomeStack} />
      <Tab.Screen name="History" component={ReqHistoryScreen} />
      <Tab.Screen name="Add" component={RequestStack} />
      <Tab.Screen name="Profile" component={ProfileStack} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}
