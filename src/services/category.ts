import {createApi} from "@reduxjs/toolkit/query/react";
import {Category, Product, SubCategory} from "@/types";
import {customBaseQueryWithAuthHandling} from "@/services/baseQuery";

export const products = createApi({
    reducerPath: "products",
    baseQuery: customBaseQueryWithAuthHandling,
    tagTypes: ["Products"],

    endpoints: (builder) => ({
        getCategories: builder.query<Category[], string>({
            query: (lang) => ({
                url: `/category?lang=${lang}`,
            }),
            providesTags: ["Products"],
            transformResponse: (response: Category[]) => {
                return response.sort((a, b) => {

                    if (a.id > b.id) {
                        return 1;
                    }
                    return -1
                }) || [];
            }
        }),
        getSubCategories: builder.query<SubCategory[], string>({
            query: (lang) => ({
                url: `/sub-category?lang=${lang}`,
            }),
            providesTags: ["Products"]
        }),
        getProducts: builder.query<Product[], string>({
            query: (lang) => ({
                url: `/sub-category-item?lang=${lang}`,
            }),
            providesTags: ["Products"]
        }),
        updateProduct: builder.mutation<void, { item_id: number; price: number }>({
            query: ({item_id, price}) => ({
                url: `/sub-category-item/${item_id}`,
                method: "PUT",
                body: {
                    price
                },
            }),
            invalidatesTags: ["Products"],
        }),

    })
})

export const {
    useGetCategoriesQuery,
    useGetSubCategoriesQuery,
    useGetProductsQuery,
    useUpdateProductMutation
} = products;
