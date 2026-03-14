import React, {createContext, useState, useContext, ReactNode, useEffect} from 'react';
import {getAddress, getCurrentLocation} from "@/utils/location";
import {Alert} from "react-native";
import {LatLng} from "react-native-maps";

// Define types
type LocationContextType = {
    pickedLocation: LatLng | undefined;
    pickedAddress: string | undefined;
    updateLocation: (lat: number, lng: number) => void;
};

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export const LocationProvider: React.FC<{ children: ReactNode }> = ({children}) => {
    const [pickedLocation, setPickedLocation] = useState<LatLng | undefined>();
    const [pickedAddress, setPickedAddress] = useState()
    const updateLocation = (lat: number, lng: number) => {
        setPickedLocation(() => {
            return ({
                latitude: lat,
                longitude: lng
            })
        });
        getAddress(lat, lng).then((data) => {
            setPickedAddress(data)
        });
    }
    useEffect(() => {
        getCurrentLocation()
            .then((data) => {
                if (data) {
                    updateLocation(data.coords.latitude, data.coords.longitude);
                }
            })
            .catch((e) => {
                if (e.message === "Permission Denied") {
                    Alert.alert("Permission Denied", "Please enable location permissions.");
                    return;
                }
                Alert.alert("Location Error", "Failed to get current location.");
            });
    }, [])
    return (
        <LocationContext.Provider value={{pickedLocation, pickedAddress, updateLocation}}>
            {children}
        </LocationContext.Provider>
    );
};

export const useLoc = (): LocationContextType => {
    const context = useContext(LocationContext);
    if (!context) {
        throw new Error("useLoc must be used within an LocationProvider");
    }
    return context;
};
