import React from "react";
import { Outlet } from "react-router-dom";
import PublicNavBar from "../shared/PublicNavBar";
import PublicFooter from "../shared/PublicFooter";

const PublicLayout = () => {
    return (
        <>
            <PublicNavBar />
            <main>
                <Outlet />
            </main>
            <PublicFooter />
        </>
    );
};

export default PublicLayout;
