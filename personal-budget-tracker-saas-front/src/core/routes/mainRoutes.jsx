import { Navigate } from "react-router-dom";
import NotFoundPage from "../pages/NotFoundPage";
import ForbiddenPage from "../pages/ForbiddenPage";
import { ROUTES } from "@/routes/routePaths";

export const mainRoutes = [
    {
        path: ROUTES.RESTRICTIONS.notFound,
        element: <NotFoundPage />,
    },
    {
        path: ROUTES.RESTRICTIONS.forbidden,
        element: <ForbiddenPage />,
    },
    {
        path: ROUTES.RESTRICTIONS.others,
        element: <Navigate to={ROUTES.RESTRICTIONS.notFound} replace />,
    },
];
