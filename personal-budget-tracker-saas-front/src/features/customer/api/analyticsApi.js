import { createApi } from "@reduxjs/toolkit/query/react";
import { generateQueryParam } from "@/core/lib/utils";
import { createBaseQuery } from "@/core/api/baseApi";

export const analyticsApi = createApi({
    reducerPath: "analyticsApi",
    baseQuery: createBaseQuery("/analytics"),
    endpoints: (builder) => ({
        getMonthlySummary: builder.query({
            query: ({ year, month }) => { console.log({year, month}); return "/monthly-summary" + generateQueryParam({ year, month }) },
        }),
        getSpendingTrends: builder.query({
            query: ({ category, month }) => { console.log({category, month}); return "/spending-trends" + generateQueryParam({ category, month }) },
        }),
        exportPdf: builder.query({
            query: () => "/export/pdf",
        }),
        exportCsv: builder.query({
            query: () => "/export/csv",
        }),
    }),
});

export const { useGetMonthlySummaryQuery, useSpendingTrendsQuery, useExportPdfQuery, useExportCsvQuery } = analyticsApi;
