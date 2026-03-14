import {createApi} from "@reduxjs/toolkit/query/react";
import {AddressData} from "@/types";
import {customBaseQueryWithAuthHandling} from "@/services/baseQuery";

export const address = createApi({
    reducerPath: "address",
    baseQuery: customBaseQueryWithAuthHandling,
    tagTypes: ["Address"],

    endpoints: (builder) => ({
        getAddress: builder.query<AddressData[], string>({
            query: (lang) => ({
                url: `/address?lang=${lang}`,
            }),

            providesTags: ["Address"]
        }),
        addAddress: builder.mutation({
            query: (body: AddressData) => ({
                url: "/address",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Address"],
        }),
        deleteAddress: builder.mutation<void, number>({
            query: (id) => ({
                url: `/address/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Address"],
        }),
    })
})

export const {useGetAddressQuery, useAddAddressMutation, useDeleteAddressMutation} = address;