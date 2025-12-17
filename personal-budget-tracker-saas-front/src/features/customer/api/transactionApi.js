import { createApi } from "@reduxjs/toolkit/query/react";
import { createBaseQuery } from "@/core/api/baseApi";

const cacheTag = ["Transactions"];
const CACHE_TIME = 60 * 10;

export const transactionApi = createApi({
    reducerPath: "transactionApi",
    baseQuery: createBaseQuery("/transactions"),
    tagTypes: ["Transactions"],
    endpoints: (builder) => ({
        getTransactions: builder.query({
            query: () => "",
            providesTags: cacheTag,
            keepUnusedDataFor: CACHE_TIME,
        }),
        createTransaction: builder.mutation({
            query: (transaction) => ({
                url: "",
                method: "POST",
                body: transaction,
            }),
            invalidatesTags: cacheTag,
        }),
        getTransaction: builder.query({
            query: (id) => `/${id}`,
            providesTags: cacheTag,
            keepUnusedDataFor: CACHE_TIME,
        }),
        updateTransaction: builder.mutation({
            query: ({ id, transaction }) => ({
                url: `/${id}`,
                method: "PATCH",
                body: transaction,
            }),
            invalidatesTags: cacheTag,
        }),
        deleteTransaction: builder.mutation({
            query: (id) => ({
                url: `/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: cacheTag,
        }),
    }),
});

export const {
    useGetTransactionsQuery,
    useGetTransactionQuery,
    useCreateTransactionMutation,
    useUpdateTransactionMutation,
    useDeleteTransactionMutation,
} = transactionApi;
