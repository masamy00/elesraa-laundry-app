import {useEffect} from "react";
import {Text} from "react-native";
import {logout} from "@/store/slices/User";
import {useDispatch} from "react-redux";
import {AppDispatch} from "@/store";

export default function Logout() {
    const dispatch: AppDispatch = useDispatch();
    useEffect(() => {
        dispatch(logout());
    }, [])
    return (<Text>Logging out...</Text>);
}