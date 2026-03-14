import React, {useState} from 'react';
<<<<<<< HEAD
import {StyleSheet, View, Image, Text, Modal, TouchableOpacity, Pressable} from "react-native";
=======
import {StyleSheet, View, Image, Text} from "react-native";
>>>>>>> origin/main
import {COLORS, FONTS, SPACING} from "@/theme";
import {Product} from '@/types';
import imageMap from "@/images";
import {useSelector} from "react-redux";
import {RootState} from "@/store";
import Input from "@/components/Input";
<<<<<<< HEAD
import Icon from "react-native-vector-icons/Ionicons";
import {useTranslation} from "react-i18next";
=======
import ButtonWT from "@/components/ButtonWT";
>>>>>>> origin/main


interface ProductTileProps {
    product: Product;
    handleSave: (id: number, price: string) => void;
<<<<<<< HEAD
    isLast?: boolean;
}

const ProductTile: React.FC<ProductTileProps> = ({product, handleSave, isLast}) => {
    const {lang} = useSelector((state: RootState) => state.lang)
    const {isStaff, isDelivery} = useSelector((state: RootState) => state.user);
    const [modalVisible, setModalVisible] = useState(false);
    const [price, setPrice] = useState(product.price.toString());
    const {t} = useTranslation();

    const onSave = () => {
        handleSave(product.id, price);
        setModalVisible(false);
    };

    const onCancel = () => {
        setPrice(product.price.toString());
        setModalVisible(false);
    };

    return (
        <View style={styles.container}>
            <View style={[styles.tile, {direction: lang !== "en" ? "rtl" : "ltr"}, isLast && {borderBottomWidth: 0}]}>
                <Image source={imageMap[product.icon]} style={styles.image}/>
                <Text style={styles.title}>{product.name}</Text>
                <Text style={styles.price}>{product.price.toFixed(2)}</Text>
                <Text style={styles.price}>LE</Text>
                {isStaff && !isDelivery && (
                    <Pressable onPress={() => setModalVisible(true)} style={styles.editButton}>
                        <Icon name="create-outline" size={22} color={COLORS.primary}/>
                    </Pressable>
                )}
            </View>

            <Modal
                visible={modalVisible}
                transparent={true}
                animationType="fade"
                onRequestClose={onCancel}
            >
                <TouchableOpacity
                    style={styles.modalOverlay}
                    activeOpacity={1}
                    onPress={onCancel}
                >
                    <Pressable style={styles.modalContent} onPress={(e) => e.stopPropagation()}>
                        <Image source={imageMap[product.icon]} style={styles.modalImage}/>
                        <Text style={styles.modalTitle}>{product.name}</Text>
                        <Text style={styles.modalCurrentPrice}>
                            {t("currentPrice")}: {product.price.toFixed(2)} LE
                        </Text>
                        <Input
                            keyboardType="numeric"
                            style={{width: "100%", marginVertical: SPACING.m}}
                            value={price}
                            onChangeText={(text: string) => setPrice(text)}
                            placeholder={t("newPrice")}
                        />
                        <View style={styles.modalButtons}>
                            <Pressable style={styles.cancelButton} onPress={onCancel}>
                                <Text style={styles.cancelButtonText}>{t("cancel")}</Text>
                            </Pressable>
                            <Pressable style={styles.saveButton} onPress={onSave}>
                                <Icon name="save-outline" size={18} color={COLORS.white}/>
                                <Text style={styles.saveButtonText}>{t("save")}</Text>
                            </Pressable>
                        </View>
                    </Pressable>
                </TouchableOpacity>
            </Modal>
=======
}

const ProductTile: React.FC<ProductTileProps> = ({product, handleSave}) => {
    const {lang} = useSelector((state: RootState) => state.lang)
    const {isStaff, isDelivery} = useSelector((state: RootState) => state.user);
    const [price, setPrice] = useState(product.price.toString());

    return (
        <View style={styles.container}>
            <View style={[styles.tile, {direction: lang !== "en" ? "rtl" : "ltr"}]}>
                <Image source={imageMap[product.icon]} style={styles.image}/>
                <Text style={styles.title}>{product.name}</Text>
                {isStaff && !isDelivery
                    ? <>
                        <ButtonWT onPress={() => {
                            handleSave(product.id, price);
                        }} icon={"save-outline"} iconStyle={{color: COLORS.primary}}
                                  style={{backgroundColor: "transparent"}}/>
                        <Input keyboardType="numeric" style={{width: "20%"}} value={price.toString()}
                               onChangeText={(text: string) => setPrice(text)}/>
                    </>
                    : <Text style={styles.price}>{product.price.toFixed(2)}</Text>}
                <Text style={styles.price}>LE</Text>
            </View>
>>>>>>> origin/main
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'relative',
    },
    tile: {
        flexDirection: "row",
        padding: SPACING.m,
        justifyContent: "space-between",
        alignItems: "center",
        borderBottomWidth: 1,
        borderColor: COLORS.lightGray,
        gap: SPACING.s,
    },
    image: {
        width: 40,
        height: 40,
        borderRadius: SPACING.s,
    },
    title: {
        flex: 1,
        fontSize: FONTS.size.m,
        textAlign: "left"
    },
    price: {
        fontSize: FONTS.size.m,
        color: COLORS.primary,
        fontWeight: "bold"
    },
<<<<<<< HEAD
    editButton: {
        padding: SPACING.s / 2,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalContent: {
        backgroundColor: COLORS.background,
        borderRadius: SPACING.m,
        padding: SPACING.l,
        width: "80%",
        alignItems: "center",
    },
    modalImage: {
        width: 60,
        height: 60,
        borderRadius: SPACING.s,
        marginBottom: SPACING.m,
    },
    modalTitle: {
        fontSize: FONTS.size.l,
        fontWeight: "bold",
        color: COLORS.black,
        marginBottom: SPACING.s,
    },
    modalCurrentPrice: {
        fontSize: FONTS.size.m,
        color: COLORS.gray,
    },
    modalButtons: {
        flexDirection: "row",
        gap: SPACING.m,
        width: "100%",
        justifyContent: "center",
    },
    cancelButton: {
        flex: 1,
        padding: SPACING.m,
        borderRadius: SPACING.s,
        borderWidth: 1,
        borderColor: COLORS.gray,
        alignItems: "center",
    },
    cancelButtonText: {
        color: COLORS.gray,
        fontSize: FONTS.size.m,
        fontWeight: "bold",
    },
    saveButton: {
        flex: 1,
        padding: SPACING.m,
        borderRadius: SPACING.s,
        backgroundColor: COLORS.primary,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: SPACING.s / 2,
    },
    saveButtonText: {
        color: COLORS.white,
        fontSize: FONTS.size.m,
        fontWeight: "bold",
    },
=======

>>>>>>> origin/main
});

export default ProductTile;
