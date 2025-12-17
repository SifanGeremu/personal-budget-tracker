import { useRoutes, useLocation } from "react-router-dom";
import { publicRoutes } from "@/features/public/routes/publicRoutes";
import { mainRoutes } from "@/core/routes/mainRoutes";
import { authRoutes } from "@/features/auth/routes/authRoutes";
import { adminRoutes } from "@/features/admin/routes/adminRoutes";
import { customerRoutes } from "@/features/customer/routes/customerRoutes";

const AppRoutes = () => {
    const location = useLocation();
    const routes = [
        ...adminRoutes,
        ...customerRoutes,
        ...authRoutes,
        ...publicRoutes,
        ...mainRoutes,
    ];

    return useRoutes(routes, location);
};

export default AppRoutes;
