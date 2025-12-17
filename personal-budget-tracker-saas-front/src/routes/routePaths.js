export const ROUTES = {
    PUBLIC: {
        landing: "/",
    },
    AUTH: {
        root: "/",
        login: "/login",
        register: "/register",
        forgotPassword: "/forgot-password",
        resetPassword: "/reset-password",
    },
    CUSTOMER: {
        root: "/",
        dashboard: "/dashboard",
        transactions: "/transactions",
        addTransaction: "/transactions/add",
        editTransaction: "/transactions/edit/:id",
        profile: "/profile",
        subscription:"/subscription",
        analytics:"/analytics",
        categories:"/categories",
        payment:"/payment",
        settings:"/settings"
    },
    ADMIN: {
        root: "/admin",
        dashboard: "/admin/dashboard",
        usersAnalytics:"/admin/usersAnalytics",
        users : "/admin/users",
        userDetail : "/admin/users/detail/:id",
        categories:"/admin/categories",
        revenue:"/admin/revenue",
        settings:"/admin/settings",
    },
    RESTRICTIONS: {
        notFound: "/not-found",
        forbidden: "/forbidden",
        others: "*",
    },
};
