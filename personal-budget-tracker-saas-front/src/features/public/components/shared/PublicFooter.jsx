import React from "react";
import { Wallet } from "lucide-react";

function PublicFooter() {
    return (
        <>
            <div className="w-full bg-[#0F172B] p-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8 ">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 text-purple-100 bg-purple-600 rounded-lg">
                                <Wallet />
                            </div>

                            <div className="flex flex-col leading-tight">
                                <span className="font-bold text-2xl text-white">Financia</span>
                                <span className="text-sm text-gray-400">Smart Finance</span>
                            </div>
                        </div>
                        <p className="text-gray-400">
                            The most beautiful and intelligent way to manage your money. Take
                            control of your financial future today.
                        </p>
                    </div>
                    <div className="md:pl-20">
                        <h3 className="text-white">Product</h3>
                        <ul className="text-gray-400 ">
                            <li className="hover:text-white">Features</li>
                            <li className="hover:text-white">Pricing</li>
                            <li className="hover:text-white">Reviews</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-white">Company</h3>
                        <ul className="text-gray-400  ">
                            <li className="hover:text-white">About Us</li>
                            <li className="hover:text-white">Contact</li>
                            <li className="hover:text-white">Blog</li>
                        </ul>
                    </div>
                </div>
                <div>
                    <div className="border bg-gray-400" />
                    <div className="flex flex-col md:flex-row justify-between text-gray-400 mt-8 gap-4  ">
                        <p className="text-center">© 2024 Financia. All rights reserved..</p>
                        <div className="flex gap-4 justify-center">
                            <p className="hover:text-white ">Privacy Policy</p>
                            <p className="hover:text-white ">Terms of Service</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default PublicFooter;
