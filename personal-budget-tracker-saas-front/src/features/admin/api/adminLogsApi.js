import { createApi } from "@reduxjs/toolkit/query/react";
import { createBaseQuery } from "@/core/api/baseApi";

export const adminLogsApi = createApi({
    reducerPath: "adminLogsApi",
    baseQuery: createBaseQuery("/log"),
    endpoints: (builder) => ({
        getLogs: builder.query({
            query: () => "",
        }),
    }),
});

export const { useGetLogsQuery } = adminLogsApi;