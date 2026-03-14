import React, {useRef, useEffect} from "react";
import {Animated} from 'react-native';

interface Props {
    children: React.ReactNode;
}

const FadeInView: React.FC<Props> = ({children}) => {
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
        }).start();
    }, []);

    return <Animated.View style={{flex: 1, opacity: fadeAnim}}>{children}</Animated.View>;
};

export default FadeInView;