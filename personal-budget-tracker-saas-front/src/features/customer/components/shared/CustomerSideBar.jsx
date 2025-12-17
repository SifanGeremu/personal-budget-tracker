import React from "react";
import SideBar from "../SideBar";

const CustomerSideBar = () => {
    return (
        <aside className="hidden lg:flex lg:w-24 hover:lg:w-64 transition-all lg:flex-col lg:fixed lg:inset-y-0 z-[999]">
            <div className="flex flex-col flex-grow shadow-lg">
                <div className="flex items-center justify-center h-16 px-4 bg-gradient-to-r from-purple-600 to-indigo-600">
                    <h1 className="text-lg font-bold text-white">
                        <span>Financia</span>
                    </h1>
                </div>
                <SideBar />
            </div>
        </aside>
    );
};

export default CustomerSideBar;
