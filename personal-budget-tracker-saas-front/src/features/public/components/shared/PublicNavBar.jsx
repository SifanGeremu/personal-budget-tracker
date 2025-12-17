import React from "react";
import Button from "@/core/components/ui/button";
import { Menu, Wallet } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/features/public/components/ui/dropdown-menu";

function PublicNavBar() {
    return (
        <header className="w-full h-16 flex items-center bg-white shadow-md justify-between px-8 md:px-16">
            <div className="flex items-center gap-3">
                <div className="p-2 text-purple-100 bg-purple-600 rounded-lg">
                    <Wallet />
                </div>

                <div className="flex flex-col leading-tight">
                    <span className="font-bold text-lg text-gray-800">Financia</span>
                    <span className="text-sm text-gray-500">Smart Finance</span>
                </div>
            </div>

            {/* Navigation */}
            <nav className=" hidden md:block">
                <div className="flex items-center gap-6">
                    <a
                        href="#features"
                        className="text-gray-600 hover:text-purple-600 transition-colors"
                    >
                        Features
                    </a>
                    <a
                        href="#reviews"
                        className="text-gray-600 hover:text-purple-600 transition-colors"
                    >
                        Reviews
                    </a>
                    <a
                        href="#pricing"
                        className="text-gray-600 hover:text-purple-600 transition-colors"
                    >
                        Pricing
                    </a>
                    <Button className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-5 rounded-xl shadow-md transition">
                        Get Started
                    </Button>
                </div>
            </nav>

            <nav className="block md:hidden">
                <DropdownMenu>
                    <DropdownMenuTrigger>
                        <Menu />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem>
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-purple-600 transition-colors"
                            >
                                Features
                            </a>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <a
                                href="#reviews"
                                className="text-gray-600 hover:text-purple-600 transition-colors"
                            >
                                Reviews
                            </a>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <a
                                href="#pricing"
                                className="text-gray-600 hover:text-purple-600 transition-colors"
                            >
                                Pricing
                            </a>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <Button className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-5 rounded-xl shadow-md transition">
                                Get Started
                            </Button>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </nav>
        </header>
    );
}

export default PublicNavBar;
