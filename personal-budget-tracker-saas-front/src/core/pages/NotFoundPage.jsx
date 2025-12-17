import React from "react";
import RedirectToDefaultPages from "../components/RedirectToDefaultPages";

const NotFoundPage = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <div className="mb-8 text-center">
                <h1 className="text-9xl text-red-500 font-bold">404</h1>
                <p className="text-5xl font-medium">Page Not Found</p>
            </div>

            <p className="text-lg">The page you are looking for does not exist.</p>
            <RedirectToDefaultPages />
        </div>
    );
};

export default NotFoundPage;
