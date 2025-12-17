import { Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { ROUTES } from "../routePaths";

const RequireRole = ({ children, allowedRoles = [] }) => {
    const { user } = useSelector((state) => state.auth);
    const location = useLocation();

    if (!user || !allowedRoles.includes(user?.role)) {
        return <Navigate to={ROUTES.RESTRICTIONS.forbidden} state={{ from: location }} replace />
    }
    console.log(allowedRoles)

    return children ? children : <Outlet />;
};

export default RequireRole;
