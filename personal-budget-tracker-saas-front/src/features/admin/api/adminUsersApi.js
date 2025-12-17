import { createApi } from "@reduxjs/toolkit/query/react";
import { createBaseQuery } from "@/core/api/baseApi";

export const adminUsersApi = createApi({
    reducerPath: "adminUsersApi",
    baseQuery: createBaseQuery("/users"),
    endpoints: (builder) => ({
        getUsers: builder.query({
            query: () => "",
        }),
        getUser: builder.query({
            query: (id) => `/${id}`,
        }),
        deleteUser: builder.mutation({
            query: ({ id }) => ({
                url: `/${id}`,
                method: "DELETE",
            }),
        }),
        updateUserRole: builder.mutation({
            query: ({id, role}) => ({
                url: `/${id}/role`,
                method: "POST",
                body: role,
            }),
        }),
    }),
});


export const {
    useGetUsersQuery,
    useGetUserQuery,
    useDeleteUserMutation,
    useUpdateUserRoleMutation,
} = adminUsersApi;