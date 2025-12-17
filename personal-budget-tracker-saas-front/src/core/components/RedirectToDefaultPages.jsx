import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/routes/routePaths";
import { ROLES } from "@/core/constants/roles";

const RedirectToDefaultPages = ({ timer = 5000 }) => {
    const { isAuthenticated, user } = useSelector((state) => state.auth);
    const navigate = useNavigate();
    const SECOND = 1000;
    const [t, setT] = useState(timer);

    // Reset timer if the prop changes
    useEffect(() => {
        setT(timer);
        const interval = setInterval(() => {
            setT((prev) => {
                if (prev <= SECOND) {
                    clearInterval(interval);
                    return 0;
                }
                return prev - SECOND;
            });
        }, SECOND);

        return () => {
            clearInterval(interval);
        };
    }, [timer]);

    useEffect(() => {
        if (t === 0) {
            // Redirect logic
            if (!isAuthenticated || !user) {
                navigate(ROUTES.PUBLIC.landing, { replace: true });
            } else if (user.role === ROLES.ADMIN) {
                navigate(ROUTES.ADMIN.dashboard, { replace: true });
            } else if (user.role === ROLES.CUSTOMER) {
                navigate(ROUTES.CUSTOMER.dashboard, { replace: true });
            } else {
                navigate(ROUTES.PUBLIC.landing, { replace: true });
            }
        }
    }, [t, isAuthenticated, user, navigate]);

    return (
        <p className="my-8 text-lg">
            You will be redirected automatically to your default page in{" "}
            <span className="text-red-500 text-2xl font-medium">{Math.ceil(t / SECOND)}</span>{" "}
            second
            {Math.ceil(t / SECOND) !== 1 ? "s" : ""}.
        </p>
    );
};

export default RedirectToDefaultPages;
