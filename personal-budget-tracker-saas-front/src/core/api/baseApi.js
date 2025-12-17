import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { formatError } from "../lib/errorHandler";

const BASE_API_URL = "http://127.0.0.1:8000";

/**
 * Factory function to create a reusable baseQuery for a feature
 * @param {string} featureEndpoint - The base path for the feature, e.g. "/customers"
 */
export const createBaseQuery = (featureEndpoint = "") => {
    const baseQuery = fetchBaseQuery({
        baseUrl: `${BASE_API_URL}/api${featureEndpoint}`, // ← Added /api
        credentials: "include", // ← THIS IS REQUIRED FOR SANCTUM
        prepareHeaders: (headers, { getState }) => {
            const tokens = getState().auth.tokens;
            if (tokens?.access_token) {
                headers.set(
                    "Authorization",
                    `${tokens.token_type || "Bearer"} ${tokens.access_token}`
                );
            }
            headers.set("Accept", "application/json");
            return headers;
        },
    });

    const baseQueryWithReauth = async (args, api, extraOptions) => {
        let result = await baseQuery(args, api, extraOptions);

        const error = formatError(result.error);
        if (result.error) return { error };

        return { data: result.data };
    };

    return baseQueryWithReauth;
};
