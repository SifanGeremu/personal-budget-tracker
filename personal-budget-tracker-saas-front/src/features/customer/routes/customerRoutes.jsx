import RequireAuth from "@/routes/guards/RequireAuth";
import DashboardPage from "../pages/DashboardPage";
import CustomerLayout from "../components/layout/CustomerLayout";
import RequireRole from "@/routes/guards/RequireRole";
import TransactionsPage from "../pages/TransactionsPage";
import AddTransactionPage from "../pages/AddTransactionPage";
import EditTransaction from "../pages/EditTransactionPage";
import Categories from "../pages/Categories";
import Payment from "../pages/Payment";
import BudgetAnalyticsPage from "../pages/BudgetAnalyticsPage";
import SubscriptionPage from "../pages/SubscriptionPage";
import { ROUTES } from "@/routes/routePaths";
import { ROLES } from "@/core/constants/roles";

export const customerRoutes = [
    {
        path: ROUTES.CUSTOMER.root,
        element: (
            <RequireAuth>
                <RequireRole allowedRoles={[ROLES.CUSTOMER]}>
                    <CustomerLayout />
                </RequireRole>
            </RequireAuth>
        ),
        children: [
            { path: ROUTES.CUSTOMER.dashboard, element: <DashboardPage /> },
            { path: ROUTES.CUSTOMER.subscription, element: <SubscriptionPage /> },
            { path: ROUTES.CUSTOMER.transactions, element: <TransactionsPage /> },
            { path: ROUTES.CUSTOMER.addTransaction, element: <AddTransactionPage /> },
            { path: ROUTES.CUSTOMER.editTransaction, element: <EditTransaction /> },
            { path: ROUTES.CUSTOMER.analytics, element: <BudgetAnalyticsPage /> },
            { path: ROUTES.CUSTOMER.categories, element: <Categories /> },
            { path: ROUTES.CUSTOMER.payment, element: <Payment /> },
        ],
    },
];
