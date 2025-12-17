// state
import usersSlice from "../usersSlice";

// api
import { adminApi } from "@/features/admin/api/adminApi";
import { adminLogsApi } from "@/features/admin/api/adminLogsApi";
import { adminRevenueApi } from "@/features/admin/api/adminRevenueApi";
import { adminUsersApi } from "@/features/admin/api/adminUsersApi";

export const adminReducer = {
    users : usersSlice.reducer,
    [adminApi.reducerPath]: adminApi.reducer,
    [adminLogsApi.reducerPath]: adminLogsApi.reducer,
    [adminRevenueApi.reducerPath]: adminRevenueApi.reducer,
    [adminUsersApi.reducerPath]: adminUsersApi.reducer,
};