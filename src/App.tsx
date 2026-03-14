import React from "react";
import RootNavigator from "@/navigation/RootNavigator";
import globalStyles from "@/styles";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { persistor, store } from "@/store";
import { View } from "react-native";
import * as SplashScreen from "expo-splash-screen";
import CustomSplashScreen from "@/screens/CustomSplashScreen";
import FadeInView from "@/components/FadeInView";
import NoConnectionScreen from "@/screens/NoConnectionScreen";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { HeaderVisibilityProvider } from "@/hooks/useHeaderVisibility";
import { LocationProvider } from "@/context/LocationContext";
import { initNotifications } from "@/utils/notifications";
import I18nContext from "@/context/I18nContext";
import useExpoPushNotification from "@/hooks/useExpoPushNotification";
import useAppReadyAndConnected from "@/hooks/useAppReadyAndConnected";

SplashScreen.preventAutoHideAsync(); // keep splash visible until we hide it manually
initNotifications();

const App: React.FC = () => {
  const [isAppReady, isConnected] = useAppReadyAndConnected();

  if (!isConnected) {
    return <NoConnectionScreen />;
  }

  if (!isAppReady) {
    return <CustomSplashScreen />;
  }

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <I18nContext splashScreen={<CustomSplashScreen />}>
          <LocationProvider>
            <HeaderVisibilityProvider>
              <SafeAreaProvider>
                <FadeInView>
                  <View style={globalStyles.container}>
                    <RootNavigator />
                  </View>
                </FadeInView>
              </SafeAreaProvider>
              <StatusBar translucent backgroundColor="transparent" />
            </HeaderVisibilityProvider>
          </LocationProvider>
        </I18nContext>
      </PersistGate>
    </Provider>
  );
};

export default App;
