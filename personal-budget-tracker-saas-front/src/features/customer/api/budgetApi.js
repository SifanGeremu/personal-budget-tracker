import { createApi } from "@reduxjs/toolkit/query/react";
import { createBaseQuery } from "@/core/api/baseApi";
import { generateQueryParam } from "@/core/lib/utils";

export const budgetApi = createApi({
    reducerPath: "budgetApi",
    baseQuery: createBaseQuery("/budgets"),
    endpoints: (builder) => ({
        getBudgets: builder.query({
            query: ({month, year})=> "/" + generateQueryParam({month, year}),
        }),
        createBudget: builder.mutation({
            query: (budget) => ({
                url: "",
                method: "POST",
                body: budget,
            }),
        }),
        getBudgetProgress: builder.query({
            query: (id) => `/${id}/progress`,
        }),
        updateBudget: builder.mutation({
            query: ({ id, budget }) => ({
                url: `/${id}`,
                method: "PATCH",
                body: budget,
            }),
        }),
        deleteBudget: builder.mutation({
            query: (id) => ({
                url: `/${id}`,
                method: "DELETE",
            }),
        }),
    }),
});

export const {
    useGetBudgetsQuery,
    useCreateBudgetMutation,
    useGetBudgetProgressQuery,
    useUpdateBudgetMutation,
    useDeleteBudgetMutation,
} = budgetApi;
