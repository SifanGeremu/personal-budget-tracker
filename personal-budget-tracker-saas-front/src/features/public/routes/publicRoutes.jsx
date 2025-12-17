import { ROUTES } from "@/routes/routePaths";
import PublicLayout from "../components/layout/PublicLayout";
import LandingPage from "../pages/LandingPage";

export const publicRoutes = [
    {
        path: ROUTES.PUBLIC.landing,
        element: <PublicLayout />,
        children: [{ index: true, element: <LandingPage /> }],
    },
];
