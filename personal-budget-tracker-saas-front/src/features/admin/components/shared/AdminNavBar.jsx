import { useState } from "react";
import { LucideMenu, LucideBell, LucideUser, LucideLogOut } from "lucide-react";
import SideBar from "../SideBar";

const AdminNavBar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="w-full z-[999]">
            <header className="bg-white shadow-sm border-b border-gray-200">
                <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center">
                        <button
                            onClick={() => setIsOpen(true)}
                            className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
                        >
                            <LucideMenu className="h-6 w-6"></LucideMenu>
                        </button>
                        <div className="ml-4 lg:ml-0">
                            <h2 className="text-lg font-semibold text-gray-900 capitalize">
                                <span className="text-sm md:text-lg">Admin Dashboard</span>
                            </h2>
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        <button
                            className="p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-full"
                            
                        >
                            <LucideBell className="h-6 w-6"></LucideBell>
                        </button>
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full flex items-center justify-center">
                                <LucideUser className="h-5 w-5 text-white"></LucideUser>
                            </div>
                            <div className="hidden sm:block">
                                <p className="text-sm font-medium text-gray-900">
                                    <span>Admin User</span>
                                </p>
                                <p className="text-xs text-gray-500">
                                    <span>Administrator</span>
                                </p>
                            </div>
                            <button
                                className="p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-full"
                                
                            >
                                <LucideLogOut className="h-6 w-6"></LucideLogOut>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <div
                onClick={() => setIsOpen(false)}
                className={`${isOpen ? "flex flex-col" : "hidden"}  fixed w-full backdrop-blur-[2px] top-0 h-screen flex-grow shadow-lg lg:hidden z-[999]`}
            >
                <div className="flex items-center justify-center w-64 h-16 px-4 bg-gradient-to-r from-purple-600 to-indigo-600">
                    <h1 className="text-lg font-bold text-white">
                        <span>Financia</span>
                    </h1>
                </div>
                <SideBar
                    NavClassName={`inset-0 w-64 z-40 lg:hidden flex-1 px-4 py-6 space-y-2 ${isOpen ? "flex flex-col" : "hidden"}`}
                    TitleClassName={` visible`}
                    ButtonClassName={`flex-start`}
                />
            </div>
        </nav>
    );
};

export default AdminNavBar;
