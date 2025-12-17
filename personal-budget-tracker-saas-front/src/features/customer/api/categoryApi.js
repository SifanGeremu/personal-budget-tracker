import { createApi } from "@reduxjs/toolkit/query/react";
import { createBaseQuery } from "@/core/api/baseApi";

const cacheTag = ["Categories"];
const CACHE_TIME = 60 * 60;

export const categoryApi = createApi({
    reducerPath: "categoryApi",
    baseQuery: createBaseQuery("/categories"),
    endpoints: (builder) => ({
        getCategories: builder.query({
            query: () => "",
            providesTags: cacheTag,
            keepUnusedDataFor: CACHE_TIME,
        }),

        createCategory: builder.mutation({
            query: (category) => ({
                url: "",
                method: "POST",
                body: category,
            }),
            invalidatesTags: cacheTag,
        }),
        getCategory: builder.query({
            query: (id) => `/${id}`,
            providesTags: cacheTag,
            keepUnusedDataFor: CACHE_TIME,
        }),
        updateCategory: builder.mutation({
            query: (id, category) => ({
                url: `/${id}`,
                method: "PUT",
                body: category,
            }),
            invalidatesTags: cacheTag,
        }),
        deleteCategory: builder.mutation({
            query: (id) => ({
                url: `/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: cacheTag,
        }),
    }),
});

export const {
    useGetCategoriesQuery,
    useCreateCategoryMutation,
    useGetCategoryQuery,
    useUpdateCategoryMutation,
    useDeleteCategoryMutation,
} = categoryApi;
