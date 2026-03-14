import React from "react";
import {Pressable, ScrollView, Text, StyleSheet, View} from "react-native";
import {COLORS, FONTS, SHADOWS, SPACING} from "@/theme";
import {useSelector} from "react-redux";
import {RootState} from "@/store";
import LoadingOverlay from "@/components/LoadingOverlay";
import {useGetCategoriesQuery} from "@/services/category";

interface Props {
    selectedIndex: number;
    onSelect: (key: number) => void;
}

const CategoryTab: React.FC<Props> = ({selectedIndex, onSelect}) => {
    const {lang} = useSelector((state: RootState) => state.lang);
    const {data, isLoading} = useGetCategoriesQuery(lang, {
        refetchOnMountOrArgChange: true,
    });


    if (isLoading) {
        return <LoadingOverlay/>;
    }

    // Handle RTL layout more effectively
    const isRTL = lang !== "en";

    return (
        <View style={styles.container}>
            <ScrollView
                style={styles.catTabContainer}
                contentContainerStyle={styles.scrollContentContainer}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                // Ensure scrolling works correctly regardless of RTL/LTR
                contentOffset={{x: isRTL ? 9999 : 0, y: 0}}
            >
                <View
                    style={isRTL ? styles.rtlItemsContainer : styles.ltrItemsContainer}
                >
                    {data &&
                        data.map((item) => (
                            <Pressable
                                style={[
                                    styles.catTab,
                                    selectedIndex === item.id ? styles.catTabActive : null,
                                ]}
                                onPress={() => onSelect(item.id)}
                                accessibilityRole="button"
                                accessibilityLabel={`Category: ${item.name}`}
                                key={item.id}
                            >
                                <Text
                                    style={[
                                        styles.tabText,
                                        selectedIndex === item.id ? styles.catTextActive : null,
                                    ]}
                                >
                                    {item.name}
                                </Text>
                            </Pressable>
                        ))}
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: "100%",
    },
    ltrItemsContainer: {
        flexDirection: "row",
        alignItems: "center",
    },
    rtlItemsContainer: {
        flexDirection: "row-reverse",
        alignItems: "center",
    },
    scrollContentContainer: {
        paddingHorizontal: 0,
        justifyContent: "center",
        minWidth: "100%",
    },
    catTabContainer: {
        backgroundColor: COLORS.lightGray,
        borderRadius: SPACING.m,
        margin: SPACING.s,
        ...SHADOWS.m,
    },
    catTabActive: {
        backgroundColor: COLORS.primary,
    },
    catTextActive: {
        color: COLORS.background,
    },
    tabText: {
        fontWeight: "bold",
        fontSize: FONTS.size.m,
        textAlign: "center",
    },
    catTab: {
        padding: SPACING.m,
        minWidth: 80, // Ensure minimum touchable width
        justifyContent: "center",
        alignItems: "center",
        marginHorizontal: 0,
    },
});

export default CategoryTab;
