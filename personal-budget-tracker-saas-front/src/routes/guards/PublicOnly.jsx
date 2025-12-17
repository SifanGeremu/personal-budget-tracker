import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import RedirectToDefaultPages from "@/core/components/RedirectToDefaultPages";

const PublicOnly = ({ children }) => {
    const { isAuthenticated } = useSelector((state) => state.auth);

    if (isAuthenticated) {
        return <RedirectToDefaultPages timer={0}/>;
    }
    return children ? children : <Outlet />;
};

export default PublicOnly;
