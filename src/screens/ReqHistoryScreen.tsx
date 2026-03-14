import React, {useEffect, useState} from "react";
import {FlatList, RefreshControl, StyleSheet, Text, View} from "react-native";
import BackgroundWrapper from "@/components/BackgroundWrapper";
import {FONTS, SPACING} from "@/theme";
import {getDeviceDetails} from "@/utils/deviceDetails";
import {useGetRequestsQuery} from "@/services/request";
import {useSelector} from "react-redux";
import {RootState} from "@/store";
import LoadingOverlay from "@/components/LoadingOverlay";
import {useTranslation} from "react-i18next";
import RequestTile from "@/components/RequestTile";
import StaffRequestTile from "@/components/StaffRequestTile";
import {RequestDetails} from "@/types";
import {useNavigation} from "@react-navigation/native";
import {TabParamList} from "@/navigation/StackScreens/AppStack";
import {StackScreenProps} from "@react-navigation/stack";
import Pagination from "@/components/Pagination";
import {useHeaderVisibility} from "@/hooks/useHeaderVisibility";

type Props = StackScreenProps<TabParamList, "History">;
const ReqHistoryScreen: React.FC<Props> = () => {
    const navigator = useNavigation();
    const {t} = useTranslation();
    const {lang} = useSelector((state: RootState) => state.lang);
    const {userId, isStaff, isDelivery} = useSelector((state: RootState) => state.user);
    const [refreshing, setRefreshing] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const PAGE_SIZE = 10; // Define how many items per page
    const {data, isLoading, refetch} = useGetRequestsQuery({
        lang,
        userId: isStaff || isDelivery ? -1 : (userId as number),
        skip: (currentPage - 1) * PAGE_SIZE,
        limit: PAGE_SIZE,
    });
    const {setVisible: setHeaderVisible} = useHeaderVisibility();
    const scrollOffset = React.useRef(0);

    const handleScroll = (event: any) => {
        const currentOffset = event.nativeEvent.contentOffset.y;
        const direction = currentOffset > scrollOffset.current ? 'down' : 'up';
        if (Math.abs(currentOffset - scrollOffset.current) > 10) { // threshold to avoid flicker
            setHeaderVisible(direction !== 'down');
        }
        scrollOffset.current = currentOffset;
    };

    useEffect(() => {
        return navigator.addListener("focus", () => {
            refetch();
        });
    }, [navigator]);

    const onRefresh = () => {
        setRefreshing(true);
        refetch().finally(() => setRefreshing(false));
    };

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    const renderRequestTile = ({item}: { item: RequestDetails }) =>
        isStaff || isDelivery ? (
            <StaffRequestTile request={item}/>
        ) : (
            <RequestTile request={item}/>
        );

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
                    }}
                >
                    {t("requestsHistory")}
                </Text>
                <View
                    style={{
                        width: "100%",
                        marginBottom: SPACING.s,
                    }}
                >
                    {data && <>
                        <Pagination
                            currentPage={currentPage}
                            totalItems={data.total}
                            pageSize={PAGE_SIZE}
                            onPageChange={handlePageChange}
                        />
                        <FlatList
                            contentContainerStyle={styles.content}
                            data={data.content}
                            keyExtractor={(item) => String(item.id)}
                            renderItem={renderRequestTile}
                            refreshControl={
                                <RefreshControl refreshing={refreshing} onRefresh={onRefresh}/>
                            }
                            onScroll={handleScroll}
                            scrollEventThrottle={16}
                        />
                    </>}
                </View>
            </View>
            <View style={{height: "3%"}}></View>
        </BackgroundWrapper>
    );
};
const dims = getDeviceDetails().dimensions;
const styles = StyleSheet.create({
    gridContainer: {
        flex: 1,
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "center",
        gap: SPACING.m,
        paddingTop: dims.height * 0.05,
    },
    content: {
        gap: SPACING.m,
        paddingHorizontal: SPACING.s,
        paddingBottom: 160,
    },
    fadeEffect: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 70, // Adjust height of fade effect as needed
        zIndex: 1,
    },
});

export default ReqHistoryScreen;
