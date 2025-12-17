import { createApi } from "@reduxjs/toolkit/query/react";
import { createBaseQuery } from "@/core/api/baseApi";

export const subscriptionApi = createApi({
    reducerPath: "subscriptionApi",
    baseQuery: createBaseQuery("/subscriptions"),
    endpoints: (builder) => ({
        getSubscriptionPlans: builder.query({
            query: () => "/plans",
        }),
        subscribe: builder.mutation({
            query: (data) => ({
                url: "/subscribe",
                method: "POST",
                body: data,
            }),
        }),
        cancelSubscription: builder.mutation({
            query: () => ({
                url: "/cancel",
                method: "POST",
            }),
        }),
    }),
});

export const {
    useGetSubscriptionPlansQuery,
    useSubscribeMutation,
    useCancelSubscriptionMutation,
} = subscriptionApi;
