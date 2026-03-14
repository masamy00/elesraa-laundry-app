import MapView, {LatLng, Marker} from "react-native-maps";
import React, {useCallback, useLayoutEffect, useState} from "react";
import {StackScreenProps} from "@react-navigation/stack";
import {Alert} from "react-native";
import ButtonWT from "@/components/ButtonWT";
import {useLoc} from "@/context/LocationContext";
import config from "@/constants";
import {ProfileStackParamList} from "@/navigation/StackScreens/ProfileStack";
import {RequestStackParamList} from "@/navigation/StackScreens/RequestStack";


type Props = StackScreenProps<ProfileStackParamList, 'Map'> | StackScreenProps<RequestStackParamList, 'Map'>;
export default function MapScreen({navigation}: Props) {
    const {pickedLocation, updateLocation} = useLoc()
    const [selectedLoc, setSelectedLoc] = useState<LatLng>({
        latitude: pickedLocation?.latitude || config.DEFAULT_GEOLOCATION.lat,
        longitude: pickedLocation?.longitude || config.DEFAULT_GEOLOCATION.lng
    });
    const selectLocationHandler = (event: any) => {
        const lat = event.nativeEvent.coordinate.latitude;
        const lng = event.nativeEvent.coordinate.longitude;
        setSelectedLoc({latitude: lat, longitude: lng});
    }
    const saveSelectedLocation = useCallback(() => {
        if (!pickedLocation) {
            Alert.alert("No Location Picked yet.");
            return
        }
        updateLocation(selectedLoc.latitude, selectedLoc.longitude);

        navigation.goBack();
    }, [navigation, selectedLoc]);
    useLayoutEffect(() => {
        navigation.setOptions({
            headerRight: ({tintColor}) => (
                <ButtonWT onPress={saveSelectedLocation} icon={"save-outline"} iconStyle={{color: tintColor}}
                          style={{backgroundColor: "transparent", padding: 0, marginRight: 10}}/>
            )
        })
    }, [navigation, saveSelectedLocation]);
    return (
        <MapView style={{flex: 1}} initialRegion={{
            latitude: pickedLocation?.latitude || config.DEFAULT_GEOLOCATION.lat,
            longitude: pickedLocation?.longitude || config.DEFAULT_GEOLOCATION.lng,
            latitudeDelta: pickedLocation ? 0.005 : 1,
            longitudeDelta: pickedLocation ? 0.005 : 1
        }} onPress={selectLocationHandler}>
            {selectedLoc && <Marker title="Drag me!" coordinate={selectedLoc} draggable
                                    onDragEnd={selectLocationHandler}/>}
        </MapView>
    );
}