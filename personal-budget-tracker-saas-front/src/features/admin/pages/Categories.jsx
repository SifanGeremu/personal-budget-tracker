import {
    Car,
    Plus,
    Search,
    Tag,
    TrendingUp,
    User,
    UtensilsCrossed,
    Home,
    Gamepad,
    Heart,
    ShoppingCart,
    Book,
    Plane,
    Wifi,
    Dumbbell,
    Shirt,
    Music,
    X,
} from "lucide-react";
import React, { useState } from "react";
import InfoCard from "../components/category/InfoCard";
import AdminCategotyCard from "../components/category/AdminCategotyCard";
import AddCategory from "@/features/customer/components/categories/AddCategory";

function Categories() {
    const [search, setSearch] = useState("");
    const [showAddCategory, setShowAddCategory] = useState(false);

    const infos = [
        {
            icon: <Tag />,
            iconbg: "bg-gradient-to-r from-blue-500 to-indigo-500",
            name: "Total Categories",
            totalNum: "8",
            tag: "total",
        },
        {
            icon: <User />,
            iconbg: "bg-gradient-to-r from-green-400 to-green-600",
            name: "Total Usage",
            totalNum: "771",
            tag: "usage",
        },
        {
            icon: <TrendingUp />,
            iconbg: "bg-gradient-to-r from-purple-400 to-purple-600",
            name: "Total Amount",
            totalNum: "$29,056",
            tag: "Volume",
        },
    ];

    const categoryContent = [
        {
            icon: <UtensilsCrossed />,
            iconbg: "bg-orange-500",
            title: "Food & Dining",
            description: "Expenses related to food and dining",
            usage: "245",
            amount: "500",
        },
        {
            icon: <Car />,
            iconbg: "bg-blue-500",
            title: "Transportation",
            description: "Expenses related to transportation",
            usage: "180",
            amount: "400",
        },
        {
            icon: <Home />,
            iconbg: "bg-green-500",
            title: "Housing",
            description: "Rent, utilities, and household expenses",
            usage: "120",
            amount: "1200",
        },
        {
            icon: <ShoppingCart />,
            iconbg: "bg-purple-500",
            title: "Groceries",
            description: "Everyday shopping for food and essentials",
            usage: "300",
            amount: "600",
        },
        {
            icon: <Heart />,
            iconbg: "bg-pink-500",
            title: "Healthcare",
            description: "Medical expenses and health insurance",
            usage: "75",
            amount: "900",
        },
        {
            icon: <Book />,
            iconbg: "bg-yellow-500",
            title: "Education",
            description: "Tuition, books, and other educational expenses",
            usage: "95",
            amount: "1500",
        },
        {
            icon: <Gamepad />,
            iconbg: "bg-indigo-500",
            title: "Entertainment",
            description: "Movies, games, subscriptions, and outings",
            usage: "220",
            amount: "300",
        },
        {
            icon: <Plane />,
            iconbg: "bg-cyan-500",
            title: "Travel",
            description: "Flights, hotels, and vacation expenses",
            usage: "40",
            amount: "2000",
        },
        {
            icon: <Wifi />,
            iconbg: "bg-teal-500",
            title: "Internet & Utilities",
            description: "Bills for internet, water, and electricity",
            usage: "150",
            amount: "250",
        },
        {
            icon: <Dumbbell />,
            iconbg: "bg-red-500",
            title: "Fitness",
            description: "Gym memberships and fitness equipment",
            usage: "90",
            amount: "450",
        },
        {
            icon: <Shirt />,
            iconbg: "bg-lime-500",
            title: "Clothing",
            description: "Apparel, shoes, and accessories",
            usage: "110",
            amount: "700",
        },
        {
            icon: <Music />,
            iconbg: "bg-rose-500",
            title: "Music & Arts",
            description: "Concerts, instruments, and art-related expenses",
            usage: "65",
            amount: "350",
        },
    ];

    const filteredContent = categoryContent.filter((category) =>
        category.title.includes(search.toLowerCase())
    );

    return (
        <div className="p-6">
            <div className="flex flex-col md:flex-row justify-between items-center mb-6">
                <div className=" mb-4">
                    <h1 className="text-3xl  font-bold">Category management</h1>
                    <p className="text-sm text-smalltext">
                        Organize your expenses with custom categories
                    </p>
                </div>

                <div>
                    <button
                        onClick={() => setShowAddCategory(!showAddCategory)}
                        className="flex  gap-2 p-4 bg-primary text-white font-bold rounded-2xl shadow hover:scale-105 cursor-pointer transition-all duration-200"
                    >
                        <Plus />
                        {showAddCategory ? "Close" : "Add Category"}
                    </button>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                {infos.map((info) => (
                    <InfoCard
                        key={info.name}
                        icon={info.icon}
                        iconbg={info.iconbg}
                        name={info.name}
                        totalNum={info.totalNum}
                        tag={info.tag}
                    />
                ))}
            </div>

            <div className="relative mb-4">
                <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-smalltext gap-2" />
                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    type="text"
                    placeholder="search categories"
                    className="border w-full focus:border-2 focus:border-primary/30 p-2 rounded-lg shadow-md outline-none pl-8"
                />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredContent.map((category) => (
                    <AdminCategotyCard
                        key={category.title}
                        icon={category.icon}
                        iconbg={category.iconbg}
                        title={category.title}
                        description={category.description}
                        usage={category.usage}
                        amount={category.amount}
                    />
                ))}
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
