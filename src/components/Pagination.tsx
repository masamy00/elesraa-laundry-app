import React from 'react';
import {View, Text, StyleSheet, Pressable} from 'react-native';
import {COLORS, FONTS, SPACING} from '@/theme';
import {useTranslation} from 'react-i18next';

interface PaginationProps {
    currentPage: number;
    totalItems: number;
    pageSize: number;
    onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
                                                   currentPage,
                                                   totalItems,
                                                   pageSize,
                                                   onPageChange,
                                               }) => {
    const {t} = useTranslation();
    const totalPages = Math.ceil(totalItems / pageSize);

    const handlePrevious = () => {
        if (currentPage > 1) {
            onPageChange(currentPage - 1);
        }
    };

    const handleNext = () => {
        if (currentPage < totalPages) {
            onPageChange(currentPage + 1);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.info}>
                <Text style={styles.text}>
                    {t('showing')} {Math.min((currentPage - 1) * pageSize + 1, totalItems)} - {Math.min(currentPage * pageSize, totalItems)} {t('of')} {totalItems}
                </Text>
            </View>
            <View style={styles.controls}>
                <Pressable
                    style={[styles.button, currentPage === 1 && styles.disabled]}
                    onPress={handlePrevious}
                    disabled={currentPage === 1}
                >
                    <Text style={styles.buttonText}>{'<'}</Text>
                </Pressable>

                <Text style={styles.pageText}>
                    {currentPage} / {totalPages}
                </Text>

                <Pressable
                    style={[styles.button, currentPage === totalPages && styles.disabled]}
                    onPress={handleNext}
                    disabled={currentPage === totalPages}
                >
                    <Text style={styles.buttonText}>{'>'}</Text>
                </Pressable>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: "space-evenly",
        marginBottom: SPACING.m,
    },
    info: {},
    text: {
        fontSize: FONTS.size.m,
    },
    controls: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    button: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: SPACING.s,
        paddingVertical: SPACING.s,
        borderRadius: 5,
    },
    buttonText: {
        color: COLORS.white,
        fontSize: FONTS.size.m,
        fontWeight: 'bold',
    },
    pageText: {
        marginHorizontal: SPACING.s,
        fontSize: FONTS.size.m,
        fontWeight: 'bold',
    },
    disabled: {
        backgroundColor: COLORS.lightGray,
        opacity: 0.7,
    }
});

export default Pagination;
