import {useEffect, useState} from "react";
import NetInfo from "@react-native-community/netinfo";
import * as SplashScreen from "expo-splash-screen";

const useAppReadyAndConnected = () => {
    const [isAppReady, setAppReady] = useState(false);
    const [isConnected, setIsConnected] = useState(true);

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener((state) => {
            setIsConnected(state.isConnected ?? false);
        });

        const prepareApp = async () => {
            try {
                await SplashScreen.hideAsync();
            } catch (e) {
                console.warn("SplashScreen hide error:", e);
            }
            await new Promise((resolve) => setTimeout(resolve, 3000));
            setAppReady(true);
        };

        prepareApp();

        return () => unsubscribe();
    }, []);

    return [isAppReady, isConnected];
}

export default useAppReadyAndConnected;