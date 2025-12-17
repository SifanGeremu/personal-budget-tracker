import { createApi } from "@reduxjs/toolkit/query/react";
import { createBaseQuery } from "@/core/api/baseApi";

export const authApi = createApi({
    reducerPath: "authApi",
    baseQuery: createBaseQuery(""),
    endpoints: (builder) => ({
        login: builder.mutation({
            query: ({ email, password }) => ({
                url: "/login",
                method: "POST",
                body: { email, password },
            }),
        }),
        register: builder.mutation({
            query: (data) => ({
                url: "/register",
                method: "POST",
                body: data,
            }),
        }),
        logout: builder.mutation({
            query: () => ({
                url: "/logout",
                method: "POST",
            }),
        }),
        refreshToken: builder.mutation({
            query: () => ({
                url: "/refresh",
                method: "POST",
            }),
        }),
        forgotPassword: builder.mutation({
            query: ({email}) => ({
                url: "/forgot-password",
                method: "POST",
                body: { email },
            }),
        }),
        resetPassword: builder.mutation({
            query: ({ email, token, password, password_confirmation }) => ({
                url: `/reset-password?email=${encodeURIComponent(email)}&token=${encodeURIComponent(token)}`,
                method: "POST",
                body: { password, password_confirmation },
            }),
        }),
        changePassword: builder.mutation({
            query: ({ oldPassword, newPassword }) => ({
                url: "/change-password",
                method: "POST",
                body: { old_password: oldPassword, new_password: newPassword },
            }),
        }),
        getCurrentUser : builder.query({
            query : ()=> "/user"
        })
    }),
});

export const {
    useLoginMutation,
    useRegisterMutation,
    useLogoutMutation,
    useRefreshTokenMutation,
    useForgotPasswordMutation,
    useResetPasswordMutation,
    useChangePasswordMutation,
    useGetCurrentUserQuery,
    useLazyGetCurrentUserQuery,
} = authApi;
