import { createApi } from "@reduxjs/toolkit/query/react";
import { createBaseQuery } from "@/core/api/baseApi";

export const adminRevenueApi = createApi({
    reducerPath: "adminRevenueApi",
    baseQuery: createBaseQuery("/admin/revenue"),
    endpoints: (builder) => ({
        getRevenueStats: builder.query({
            query: () => "",
        }),
    }),
});

export const {
    useGetRevenueStatsQuery,
} = adminRevenueApi;
