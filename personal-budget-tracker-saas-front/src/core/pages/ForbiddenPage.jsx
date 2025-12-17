import React from "react";
import { useLocation } from "react-router-dom";
import RedirectToDefaultPages from "../components/RedirectToDefaultPages";

const ForbiddenPage = () => {
    const location = useLocation();

    const notAllowedPage = location.state?.from?.pathname;

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <div className="mb-4 text-center">
                <h1 className="text-6xl text-red-500 font-bold">403</h1>
                <p className="text-4xl font-medium">Forbidden</p>
            </div>

            <p className="text-lg">
                You do not have permission to access
                <span className="mx-2 px-2 py-1 bg-black text-white rounded-lg">
                    {notAllowedPage ? notAllowedPage : "this"}
                </span>
                page.
            </p>
            <RedirectToDefaultPages/>
        </div>
    );
};

export default ForbiddenPage;
