import { createApi } from "@reduxjs/toolkit/query/react";
import { generateQueryParam } from "@/core/lib/utils";
import { createBaseQuery } from "@/core/api/baseApi";

export const billsApi = createApi({
    reducerPath: "billsApi",
    baseQuery: createBaseQuery("/bills"),
    endpoints: (builder) => ({
        getBills: builder.query({
            query: (params) => "/" + generateQueryParam(params),
        }),
        addBill: builder.mutation({
            query: (bill) => ({
                url: "",
                method: "POST",
                body: bill,
            }),
        }),
        updateBill: builder.mutation({
            query: ({ id, bill }) => ({
                url: `/${id}/mark-paid`,
                method: "PATCH",
                body: bill,
            }),
        }),
    }),
});

export const { useGetBillsQuery, useAddBillMutation, useUpdateBillMutation } = billsApi;
