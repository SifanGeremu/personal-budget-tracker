import { adminApi } from "@/features/admin/api/adminApi";
import { adminLogsApi } from "@/features/admin/api/adminLogsApi";
import { adminRevenueApi } from "@/features/admin/api/adminRevenueApi";
import { adminUsersApi } from "@/features/admin/api/adminUsersApi";

export const adminMiddleware = [
    adminApi.middleware,
    adminLogsApi.middleware,
    adminRevenueApi.middleware,
    adminUsersApi.middleware,
];
