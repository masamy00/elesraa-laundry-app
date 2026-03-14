import {createApi} from "@reduxjs/toolkit/query/react";
import {RequestDetails, RequestResponse, StatusEnum} from "@/types";
import {customBaseQueryWithAuthHandling} from "@/services/baseQuery";

export const requestApi = createApi({
    reducerPath: "requestApi",
    baseQuery: customBaseQueryWithAuthHandling,
    tagTypes: ["Request"],

    endpoints: (builder) => ({
        getRequests: builder.query<RequestResponse, { lang: string; userId: number, limit: number, skip: number }>({
            query: ({lang, limit, skip}) => ({
                url: `/request`,
                method: 'GET',
                params: {
                    lang,
                    include_full: true,
                    limit: limit,
                    skip: skip,
                },
            }),

            transformResponse: (response: RequestResponse, meta, arg) => {
                let data: RequestDetails[] = response.content
                    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
                    .sort((a, b) => {
                        const isACancelled = a.status === 'cancelled';
                        const isBCancelled = b.status === 'cancelled';

                        if (isACancelled && !isBCancelled) return 1;
                        if (!isACancelled && isBCancelled) return -1;
                        return 0;
                    }) || [];
                if (arg.userId === -1) {
                    return {content: data, total: response.total};
                }
                data = data.filter((request: RequestDetails) => request.user_id === arg.userId)
                return {content: data, total: response.total};
            },

            providesTags: ['Request'],
        }),
        addRequest: builder.mutation({
            query: (body: { address_id: number, service_id: number }) => ({
                url: "/request",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Request"],
        }),
        updateRequest: builder.mutation<void, { request_id: number; request_status: StatusEnum }>({
            query: ({request_id, request_status}) => ({
                url: `/request/${request_id}`,
                method: "PUT",
                params: {
                    request_status,
                },
            }),
            invalidatesTags: ["Request"],
        }),
        deleteRequest: builder.mutation<void, number>({
            query: (id) => ({
                url: `/request/${id}/cancel`,
                method: "PUT",
            }),
            invalidatesTags: ["Request"],
        }),
    })
})

export const {
    useGetRequestsQuery,
    useAddRequestMutation,
    useUpdateRequestMutation,
    useDeleteRequestMutation
} = requestApi;
