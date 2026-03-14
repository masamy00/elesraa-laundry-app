import {createApi} from "@reduxjs/toolkit/query/react";
import {Service} from "@/types";
import {customBaseQueryWithAuthHandling} from "@/services/baseQuery";

export const serviceApi = createApi({
    reducerPath: "serviceApi",
    baseQuery: customBaseQueryWithAuthHandling,
    tagTypes: ["Request"],

    endpoints: (builder) => ({
        getServices: builder.query<Service[], string>({
            query: (lang) => ({
                url: `/service?lang=${lang}`,
            }),

        }),

    })
})

export const {useGetServicesQuery} = serviceApi;