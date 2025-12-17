import RegisterForm from "@/features/auth/pages/RegisterForm";
import LoginForm from "@/features/auth/pages/LoginForm";
import ForgotPassword from "@/features/auth/pages/ForgotPassword";
import PublicOnly from "@/routes/guards/PublicOnly";
import { ROUTES } from "@/routes/routePaths";
import ResetPassword from "../pages/ResetPassword";

export const authRoutes = [
    {
        path: ROUTES.AUTH.root,
        element: <PublicOnly />,
        children: [
            { path: ROUTES.AUTH.login, element: <LoginForm /> },
            { path: ROUTES.AUTH.register, element: <RegisterForm /> },
            { path: ROUTES.AUTH.forgotPassword, element: <ForgotPassword /> },
            { path: ROUTES.AUTH.resetPassword, element: <ResetPassword /> },
        ],
    },
];
