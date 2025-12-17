import React, { useEffect, useState } from "react";
import CategoryCard from "../components/categories/CategoryCard";
import {
    Book,
    Car,
    Gamepad,
    Heart,
    LucideGrid3X3,
    List,
    Pizza,
    Plus,
    Search,
    ShoppingCart,
    X,
} from "lucide-react";
import AddCategory from "../components/categories/AddCategory";

function Categories() {
    const lists = [
        {
            icon: <Pizza />,
            iconbg: "bg-gradient-to-r from-red-400 to-red-600",
            name: "Food & Dinning",
            description: "Restaurants, groceries, and food delivery",
            transactions: "24",
            totalAmount: "1250",
        },
        {
            icon: <Car />,
            iconbg: "bg-gradient-to-r from-blue-400 to-indigo-600",
            name: "Transportation",
            description: "Gas, public transport, rideshare",
            transactions: "12",
            totalAmount: "300",
        },
        {
            icon: <Gamepad />,
            iconbg: "bg-gradient-to-r from-green-400 to-emerald-600",
            name: "Entertainment",
            description: "Movies, games, subscriptions",
            transactions: "8",
            totalAmount: "200",
        },
        {
            icon: <ShoppingCart />,
            iconbg: "bg-gradient-to-r from-yellow-400 to-orange-500",
            name: "Shopping",
            description: "Clothing, electronics, personal items",
            transactions: "5",
            totalAmount: "150",
        },
        {
            icon: <Heart />,
            iconbg: "bg-gradient-to-r from-pink-400 to-rose-600",
            name: "Healthcare",
            description: "Medical expenses, pharmacy, wellness",
            transactions: "5",
            totalAmount: "150",
        },
        {
            icon: <Book />,
            iconbg: "bg-gradient-to-r from-purple-400 to-indigo-600",
            name: "Education",
            description: "Courses, books, learning materials",
            transactions: "5",
            totalAmount: "150",
        },
    ];

    const [view, setView] = useState("grid");
    const [search, setSearch] = useState("");
    const [showAddCategory, setShowAddCategory] = useState(false);

    const filteredLists = lists.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="p-6 bg-gray-50">
            <div className="flex flex-col md:flex-row justify-between items-center mb-6">
                <div className=" mb-4">
                    <h1 className="text-4xl text-primary font-bold">Category management</h1>
                    <p className="text-md text-smalltext">
                        Organize your expenses with custom categories
                    </p>
                </div>

                <div>
                    <button
                        onClick={() => setShowAddCategory(!showAddCategory)}
                        className="flex  gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600
 text-white font-bold rounded-2xl shadow hover:scale-105 cursor-pointer transition-all duration-200"
                    >
                        <Plus />
                        {showAddCategory ? "Close" : "Add Category"}
                    </button>
                </div>
            </div>

            <div className=" w-full flex items-center justify-between flex-col md:flex-row pb-4">
                <div className="relative mb-4 bg-white">
                    <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-smalltext gap-2" />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        type="text"
                        placeholder="search categories"
                        className="border w-100 focus:border-2 focus:border-primary/30 p-2 rounded-lg shadow-md outline-none pl-8"
                    />
                </div>
                <div className="flex justify-end gap-2 mb-6 ">
                    <div className="flex items-center gap-2 bg-white rounded-xl p-1 shadow-sm border border-gray-200">
                        <button
                            onClick={() => setView("grid")}
                            className={`p-2 rounded-lg ${view === "grid" ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md" : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"} cursor-pointer`}
                        >
                            <LucideGrid3X3 width="24" height="24" className="h-4 w-4"/>
                        </button>
                        <button
                            onClick={() => setView("list")}
                            className={`p-2 rounded-lg ${view === "list" ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md" : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"} cursor-pointer`}
                        >
                            <List width="24" height="24" className=" h-4 w-4"/>
                        </button>
                    </div>
                </div>
            </div>

            <div>
                {filteredLists.length > 0 ? (
                    view === "grid" ? (
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {filteredLists.map((item) => (
                                <CategoryCard
                                    key={item.name}
                                    icon={item.icon}
                                    iconbg={item.iconbg}
                                    name={item.name}
                                    description={item.description}
                                    transactions={item.transactions}
                                    totalAmount={item.totalAmount}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col gap-4">
                            {filteredLists.map((item) => (
                                <CategoryCard
                                    key={item.name}
                                    icon={item.icon}
                                    iconbg={item.iconbg}
                                    name={item.name}
                                    description={item.description}
                                    transactions={item.transactions}
                                    totalAmount={item.totalAmount}
                                />
                            ))}
                        </div>
                    )
                ) : (
                    <p>No categories found</p>
                )}
            </div>

            {showAddCategory && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
                    onClick={() => setShowAddCategory(false)}
                >
                    <div
                        className="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setShowAddCategory(false)}
                            className="absolute top-3 right-8 rounded-full p-2 text-gray-500 hover:text-gray-800 cursor-pointer"
                        >
                            <X />
                        </button>
                        <AddCategory />
                    </div>
                </div>
            )}
        </div>
    );
}

export default Categories;
