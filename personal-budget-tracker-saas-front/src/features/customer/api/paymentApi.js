import { createApi } from "@reduxjs/toolkit/query/react";
import { createBaseQuery } from "@/core/api/baseApi";

export const paymentApi = createApi({
    reducerPath: "paymentApi",
    baseQuery: createBaseQuery("/payment"),
    endpoints: (builder) => ({
        pay: builder.mutation({
            query: (data) => ({
                url: "/pay",
                method: "POST",
                body: data,
            }),
        }),
    }),
});

export const { usePayMutation } = paymentApi;
