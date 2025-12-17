import RequireAuth from "@/routes/guards/RequireAuth";
import RequireRole from "@/routes/guards/RequireRole";

import AdminLayout from "../components/layout/AdminLayout";
import AdminDashboardPage from "../pages/AdminDashboardPage";

import UsersAnalytics from "../components/UsersAnalytics";
import UserManagementPage from "../pages/UserManagementPage";
import UserDetailPage from "../pages/UserDetailPage/UserDetailPage";
import AdminSubscription from "../pages/AdminSubscriptionPage";
import Categories from "../pages/Categories";
import { ROUTES } from "@/routes/routePaths";
import { ROLES } from "@/core/constants/roles";

export const adminRoutes = [
    {
        path: ROUTES.ADMIN.root,
        element: (
            <RequireAuth>
                <RequireRole allowedRoles={[ROLES.ADMIN]}>
                    <AdminLayout />
                </RequireRole>
            </RequireAuth>
        ),

        children: [
            { path: ROUTES.ADMIN.dashboard, element: <AdminDashboardPage /> },
            { path: ROUTES.ADMIN.usersAnalytics, element: <UsersAnalytics /> },
            { path: ROUTES.ADMIN.users, element: <UserManagementPage /> },
            { path: ROUTES.ADMIN.userDetail, element: <UserDetailPage /> },
            { path: ROUTES.ADMIN.revenue, element: <AdminSubscription /> },
            { path: ROUTES.ADMIN.categories, element: <Categories /> },
        ],
    },
];
