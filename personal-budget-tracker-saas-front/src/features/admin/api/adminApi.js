import { createApi } from "@reduxjs/toolkit/query/react";
import { createBaseQuery } from "@/core/api/baseApi";

export const adminApi = createApi({
    reducerPath: "adminApi",
    baseQuery: createBaseQuery("/adminUser"),
    endpoints: (builder) => ({
        getUser: builder.query({
            query: () => "/",
        }),
        updateUser: builder.mutation({
            query: (data) => ({
                url: "/",
                method: "PATCH",
                body: data,
            }),
        }),
        deleteUser: builder.mutation({
            query: () => ({
                url: "/",
                method: "DELETE",
            }),
        }),
    }),
});

export const { useGetUserQuery, useUpdateUserMutation, useDeleteUserMutation } = adminApi;
