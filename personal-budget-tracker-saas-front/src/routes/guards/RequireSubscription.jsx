import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import { ROUTES } from "../routePaths";

const RequireSubscription = ({ children, levels = [] }) => {
    const { user } = useSelector((state) => state.auth);

    if (!user || !levels.includes(user?.role)) {
        return <Navigate to={ROUTES.RESTRICTIONS.forbidden} replace />;
    }

    return children ? children : <Outlet />;
};

export default RequireSubscription;
