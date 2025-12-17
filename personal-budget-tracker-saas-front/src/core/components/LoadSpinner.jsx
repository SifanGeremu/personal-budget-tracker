import React from "react";

export const ComponentLoader = () => {
    return (
        <div className="flex items-center justify-center h-full w-full my-8 mx-auto">
            <div className="animate-spin rounded-full h-8 w-8 border-6 border-t-transparent border-black"></div>
        </div>
    );
};

export const PageLoader = () => {
    return (
        <div className="absolute top-0 left-0 flex items-center justify-center h-screen w-screen">
            <div className="animate-spin rounded-full h-8 w-8 border-6 border-t-transparent border-black"></div>
        </div>
    );
};
