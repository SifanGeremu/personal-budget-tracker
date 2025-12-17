import React from "react";
import { Outlet } from "react-router-dom";
import CustomerNavBar from "../shared/CustomerNavBar";
import CustomerSideBar from "../shared/CustomerSideBar";

const CustomerLayout = () => {
    return (
        <>
            <CustomerSideBar />
            <main className="lg:pl-24 relative min-h-screen">
                <CustomerNavBar />
                <Outlet />
            </main>
        </>
    );
};

export default CustomerLayout;
