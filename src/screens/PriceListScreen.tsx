import {View, StyleSheet, FlatList, Text, Keyboard, Pressable} from "react-native";
import React, {useMemo, useState} from "react";
import {COLORS, FONTS, SHADOWS, SPACING} from "@/theme";
import {getDeviceDetails} from "@/utils/deviceDetails";
import BackgroundWrapper from "@/components/BackgroundWrapper";
import SubCategoryTab from "@/components/SubCategory/SubCategoryTab";
import {Product} from "@/types";
import {useSelector} from "react-redux";
import {RootState} from "@/store";
import {useGetProductsQuery, useUpdateProductMutation} from "@/services/category";
import LoadingOverlay from "@/components/LoadingOverlay";
import ProductTile from "@/components/ProductTile";
import Icon from "react-native-vector-icons/Ionicons";
import {StackScreenProps} from "@react-navigation/stack";
import {HomeStackParams} from "@/navigation/StackScreens/HomeStack";
import TopBanner from "@/components/TopBanner";
import {useTranslation} from "react-i18next";
import {useHeaderVisibility} from "@/hooks/useHeaderVisibility";


type Props = StackScreenProps<HomeStackParams, "Menu">;
const PriceListScreen: React.FC<Props> = ({navigation, route}) => {
    const {t} = useTranslation();
    const [showSuccess, setShowSuccess] = useState(false);
    const [updateRequest] = useUpdateProductMutation();
    const {lang} = useSelector((state: RootState) => state.lang);
    const selCat = route.params.category;
    const [selSubCat, setSelSubCat] = useState<number>(0);
    const {data: products, isLoading} = useGetProductsQuery(lang, {
        refetchOnMountOrArgChange: true,
    });
    const { setVisible: setHeaderVisible } = useHeaderVisibility();
    const scrollOffset = React.useRef(0);

    const handleScroll = (event: any) => {
        const currentOffset = event.nativeEvent.contentOffset.y;
        const direction = currentOffset > scrollOffset.current ? 'down' : 'up';
        if (Math.abs(currentOffset - scrollOffset.current) > 10) { // threshold to avoid flicker
            setHeaderVisible(direction !== 'down');
        }
        scrollOffset.current = currentOffset;
    };

    const handleSave = async (id: number, price: string) => {
        try {
            if (parseInt(price)) {
                await updateRequest({
                    item_id: id,
                    price: parseInt(price),
                }).unwrap();
                setShowSuccess(true);
            } else {
                throw new Error("Price must be a valid number");
            }
        } catch (err) {
            console.error("Update failed:", err);
        }
    };
    // Filter products based on selected subcategory
    const filteredProducts = useMemo(
        () =>
            products?.filter((item: Product) => item.sub_category_id === selSubCat) ||
            [],
        [products, selSubCat]
    );


    const handleSubCatSelect = (key: number) => {
        if (selSubCat === key) {
            return;
        }
        setSelSubCat(key);
    };

    if (isLoading) {
        return <LoadingOverlay/>;
    }


    return (
        <BackgroundWrapper>
            <View style={[styles.gridContainer]}>
                <Text
                    style={{
                        fontSize: FONTS.size.xl,
                        fontWeight: "bold",
                        paddingBottom: 10,
                        borderBottomWidth: 2,
                        marginBottom: SPACING.s,
                        textAlign: "center",
                    }}
                >
                    {selCat.name}
                </Text>
                <SubCategoryTab
                    selectedIndex={selSubCat}
                    selectedCategory={selCat.id}
                    onSelect={handleSubCatSelect}
                />
                <View style={styles.content}>
                    <FlatList
                        data={filteredProducts}
                        keyExtractor={(item) => String(item.id)}
<<<<<<< HEAD
                        renderItem={({item, index}) => (
                            <ProductTile product={item} handleSave={handleSave} isLast={index === filteredProducts.length - 1}/>
                        )}
                        onScroll={handleScroll}
                        scrollEventThrottle={16}
                        keyboardShouldPersistTaps="handled"
                    />
=======
                        renderItem={({item}) => <ProductTile product={item} handleSave={handleSave}/>}
                        onScroll={handleScroll}
                        scrollEventThrottle={16}
                    />
                    <View style={{height: 30}}>

                    </View>
>>>>>>> origin/main
                </View>
            </View>
            <View style={{height: "3%"}}></View>
            <Pressable
                style={styles.backButton}
                onPress={() => {
                    Keyboard.dismiss();
                    setHeaderVisible(true);
                    navigation.goBack();
                }}
            >
                <Icon name="chevron-back-outline" size={30} color={COLORS.primary}/>
            </Pressable>
            {showSuccess && <TopBanner text={t("priceUpdatedSuccessfully")} showSuccess={showSuccess}
                                       setShowSuccess={setShowSuccess}/>}
        </BackgroundWrapper>
    );
};

const dims = getDeviceDetails().dimensions;
const styles = StyleSheet.create({
    gridContainer: {
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "center",
        gap: SPACING.m,
        paddingTop: dims.height * 0.05,
    },
    iosShadow: {
        ...SHADOWS.s,
    },
    content: {
<<<<<<< HEAD
        height: dims.height * 0.7,
        width: "100%",
        marginHorizontal: SPACING.s,
=======
        height: dims.height * 0.75,
        width: "100%",
        margin: SPACING.s,
>>>>>>> origin/main
    },
    buttonText: {
        color: "white",
        fontSize: 16,
    },
    fadeEffect: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 70,
        zIndex: 1,
    },
    backButton: {
        position: "absolute",
        top: SPACING.xxl,
        left: SPACING.s,
        borderRadius: 50,
        padding: SPACING.s,
    },
});

export default PriceListScreen;
