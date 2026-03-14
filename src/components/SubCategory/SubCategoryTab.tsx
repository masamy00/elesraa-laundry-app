import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { SPACING } from "@/theme";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { SubCategory } from "@/types";
import LoadingOverlay from "@/components/LoadingOverlay";
import { useGetSubCategoriesQuery } from "@/services/category";
import SubCategoryItem from "@/components/SubCategory/SubCategoryItem";

interface Props {
  selectedIndex: number;
  selectedCategory: number;
  onSelect: (key: number) => void;
}

const SubCategoryTab: React.FC<Props> = ({
  selectedIndex,
  selectedCategory,
  onSelect,
}) => {
  const { lang } = useSelector((state: RootState) => state.lang);
  const { data, isLoading } = useGetSubCategoriesQuery(lang, {
    refetchOnMountOrArgChange: true,
  });

  // Filter subcategories for the selected category
  const subCatData = React.useMemo(() => {
    if (!data || !Array.isArray(data)) return [];
    return data.filter((item: SubCategory) => item.category_id === selectedCategory) || [];
  }, [data, selectedCategory]);

  // If category changes, select the first subcategory of that category if available
  useEffect(() => {
    if (subCatData && subCatData.length > 0) {
      // If the currently selected subcategory doesn't belong to the current category
      // or if no subcategory is selected yet, select the first one
      const belongsToCurrentCategory = subCatData.some(item => item.id === selectedIndex);
      if (!belongsToCurrentCategory) {
        onSelect(subCatData[0].id);
      }
    }
  }, [subCatData, selectedCategory, selectedIndex]);

  if (isLoading) return <LoadingOverlay />;

  return (
    <View style={[styles.catTabContainer, { flexDirection: lang !== "en" ? "row-reverse" : "row" }]}>
      {subCatData.map((item) => (
        <SubCategoryItem
          key={item.id}
          item={item}
          isActive={selectedIndex === item.id}
          onSelect={() => onSelect(item.id)}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  catTabContainer: {
    flexGrow: 0,
    flexDirection: "row",
    justifyContent: "space-evenly",
    flexWrap: "wrap", // Allow wrapping if there are many subcategories
    borderRadius: SPACING.m,
    paddingVertical: 0,
  },
});

export default SubCategoryTab;
