import { createApi } from "@reduxjs/toolkit/query/react";
import { createBaseQuery } from "@/core/api/baseApi";

export const adminSubscriptionApi = createApi({
    reducerPath: "adminsubscriptionApi",
    baseQuery: createBaseQuery("/subscriptions"),
    endpoints: (builder) => ({
        getSubscriptions: builder.query({
            query: () => "",
        }),
        updateSubscription: builder.mutation({
            query: (data) => ({
                url: "",
                method: "PATCH",
                body: data,
            }),
        }),
        deleteSubscription: builder.mutation({
            query: (id) => ({
                url: `/${id}`,
                method: "DELETE",
            }),
        }),
        createSubscription: builder.mutation({
            query: (data) => ({
                url: "",
                method: "POST",
                body: data,
            }),
        }),
    }),
});

export const {
    useGetSubscriptionsQuery,
    useUpdateSubscriptionMutation,
    useDeleteSubscriptionMutation,
    useCreateSubscriptionMutation,
} = adminSubscriptionApi;
