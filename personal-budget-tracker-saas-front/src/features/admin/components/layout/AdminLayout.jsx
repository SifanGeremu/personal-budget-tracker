import React from "react";
import { Outlet } from "react-router-dom";
import AdminSideBar from "../shared/AdminSideBar";
import AdminNavBar from "../shared/AdminNavBar";

const AdminLayout = () => {
    return (
        <>
            <AdminSideBar />
            <main className="lg:pl-24 relative min-h-screen">
                <AdminNavBar />
                <Outlet />
            </main>
        </>
    );
};

export default AdminLayout;
