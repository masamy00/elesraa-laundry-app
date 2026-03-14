import config from "@/constants";
import axios from "axios";
import {getCurrentPositionAsync, requestForegroundPermissionsAsync} from "expo-location";

export function getMapPreview(lat: number | undefined, lng: number | undefined): string {
    return `https://maps.googleapis.com/maps/api/staticmap?center=${lat},${lng}&zoom=16&size=600x300&maptype=roadmap&markers=color:red%7Clabel:S%7C${lat},${lng}&key=${config.GOOGLE_MAPS_API_KEY}`;
}

export async function getAddress(lat: number | undefined, lng: number | undefined) {
    try {
        const response = await axios.get(`https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${config.GOOGLE_MAPS_API_KEY}`);
        return response.data.results[0].formatted_address;
    } catch (e) {
        throw e;
    }

}

export const getCurrentLocation = async () => {
    try {
        const {status} = await requestForegroundPermissionsAsync();
        if (status !== 'granted') {
            throw new Error('Permission Denied');
        }
        return await getCurrentPositionAsync();
    } catch (error) {
        throw new Error("Location Error");
    }
};

export const generateLocationUrl = (lat: number, lng: number) => {
    return `https://www.google.com/maps?q=${lat},${lng}`;
}
