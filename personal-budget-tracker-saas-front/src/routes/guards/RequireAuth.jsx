import React from "react";
import { Outlet, Navigate, useLocation } from "react-router-dom";
import { ROUTES } from "../routePaths.js";

import { useSelector } from "react-redux";

const RequireAuth = ({ children }) => {
    const { isAuthenticated } = useSelector((state) => state.auth);
    const location = useLocation();

    if (!isAuthenticated) {
        return <Navigate to={ROUTES.AUTH.login} state={{ from: location }} replace />;
    }

    return children ? children : <Outlet />;
};

export default RequireAuth;
