import React, {useState, useRef, createContext, useContext} from 'react';
import {View, Animated, StyleSheet, Pressable, LayoutChangeEvent, ViewStyle} from 'react-native';
import {COLORS, SHADOWS, SPACING} from "@/theme";
import {getDeviceDetails} from "@/utils/deviceDetails";

interface ExpandableViewProps {
    children: React.ReactNode;
    style?: ViewStyle | ViewStyle[];
    onExpand?: () => void;
}

interface CollapseProps {
    children: React.ReactNode;
    style?: ViewStyle;
}

interface ExpandProps {
    children: React.ReactNode;
    style?: ViewStyle;
}

// Context to share state
const ExpandableContext = createContext<{
    expanded: boolean;
    toggleExpand: () => void;
    animatedWidth: Animated.Value;
    animatedHeight: Animated.Value;
    handleLayout: (event: LayoutChangeEvent) => void;
} | null>(null);

const dims = getDeviceDetails().dimensions;

// ✅ Main ExpandableView Component
const ExpandableView: React.FC<ExpandableViewProps> & {
    Collapse: React.FC<CollapseProps>;
    Expand: React.FC<ExpandProps>;
} = ({children, style, onExpand}) => {
    const [expanded, setExpanded] = useState(false);
    const [contentSize, setContentSize] = useState({width: dims.width * 0.5, height: dims.height * 0.2});

    const animatedWidth = useRef(new Animated.Value(contentSize.width)).current;
    const animatedHeight = useRef(new Animated.Value(contentSize.height)).current;

    const toggleExpand = () => {
        if (expanded) {

            animatedWidth.resetAnimation();
            animatedHeight.resetAnimation();
        }

        Animated.parallel([
            Animated.spring(animatedWidth, {
                toValue: expanded ? contentSize.width : dims.width * 0.9,
                useNativeDriver: false,
            }),
            Animated.spring(animatedHeight, {
                toValue: expanded ? contentSize.height : dims.height * 0.8,
                useNativeDriver: false,
            }),
        ]).start();

        setExpanded(!expanded);
        if (onExpand) {
            onExpand();
        }
    };

    const handleLayout = (event: LayoutChangeEvent) => {
        const {width, height} = event.nativeEvent.layout;
        if (!expanded) {
            setContentSize({width, height});
            animatedWidth.setValue(width);
            animatedHeight.setValue(height);
        }
    };

    return (
        <ExpandableContext.Provider value={{expanded, toggleExpand, animatedWidth, animatedHeight, handleLayout}}>
            <Pressable onPress={toggleExpand} style={[styles.container, style]}>
                {children}
            </Pressable>
        </ExpandableContext.Provider>
    );
};

// ✅ Collapse View Component (Customizable)
ExpandableView.Collapse = ({children, style}: CollapseProps) => {
    const context = useContext(ExpandableContext);
    if (!context) return null;

    return !context.expanded ? <View style={[styles.collapseContainer, style]}>{children}</View> : null;
};

// ✅ Expand View Component (Customizable)
ExpandableView.Expand = ({children, style}: ExpandProps) => {
    const context = useContext(ExpandableContext);
    if (!context) return null;

    return (
        context.expanded && (
            <Animated.View
                style={[styles.expandedContainer, {width: context.animatedWidth, height: context.animatedHeight}]}>
                <View onLayout={context.handleLayout} style={[styles.content, style]}>
                    {children}
                </View>
            </Animated.View>
        )
    );
};

// ✅ Styles
const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        overflow: 'hidden',
    },
    collapseContainer: {
        alignItems: 'center',
        justifyContent: 'flex-start',
        padding: SPACING.m,
        gap: SPACING.m,
        borderRadius: 10,
    },
    expandedContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        marginTop: SPACING.s,
        borderRadius: SPACING.s,
        padding: SPACING.s,
        backgroundColor: COLORS.background,
        ...SHADOWS.m,
    },
    content: {
        alignItems: 'center',
    },
});

export default ExpandableView;

