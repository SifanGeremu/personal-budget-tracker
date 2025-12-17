import React from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from "recharts";

import {
    Users,
    Tag,
    TrendingUp,
    Menu,
    Bell,
    User,
    LogOut,
    TrendingDown,
    Download,
} from "lucide-react";

import { Card, CardContent, CardHeader } from "@/core/components/ui/card";
import GeoDistributionCard from "./charts/GeoDistributionCard";

const Header = () => (
    <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center">
                <button className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100">
                    <Menu className="h-6 w-6" />
                </button>
                <div className="ml-4 lg:ml-0">
                    <h2 className="text-lg font-semibold text-gray-900 capitalize">
                        <span>admin analytics</span>
                    </h2>
                </div>
            </div>
            <div className="flex items-center space-x-4">
                <button className="p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-full">
                    <Bell className="h-5 w-5" />
                </button>
                <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full flex items-center justify-center">
                        <User className="h-4 w-4 text-white" />
                    </div>
                    <div className="hidden sm:block">
                        <p className="text-sm font-medium text-gray-900">
                            <span>Admin User</span>
                        </p>
                        <p className="text-xs text-gray-500">
                            <span>Administrator</span>
                        </p>
                    </div>
                    <button className="p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-full">
                        <LogOut className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </div>
    </header>
);

const StatsCard = ({ title, value, trend, trendColor, iconBg, iconColor, icon }) => (
    <Card className="rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
        <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${iconBg}`}>
                    {React.cloneElement(icon, { className: `h-6 w-6 text-white ${iconColor}` })}
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${trendColor}`}>
                    {trendColor.includes("red") ? (
                        <TrendingDown className="h-4 w-4" />
                    ) : (
                        <TrendingUp className="h-4 w-4" />
                    )}
                    <span>{trend}</span>
                </div>
            </div>
            <CardHeader className="p-0">
                <h3 className="text-sm font-medium text-gray-600 mb-1">{title}</h3>
            </CardHeader>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
        </CardContent>
    </Card>
);

const UserGrowthChart = () => {
    const data = [
        { name: "Jan", users: 20 },
        { name: "Feb", users: 28, churned: 18 },
        { name: "Mar", users: 32 },
        { name: "Apr", users: 25 },
        { name: "May", users: 28 },
        { name: "Jun", users: 22 },
    ];

    return (
        <div className="xl:col-span-2">
            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-gray-900">User Growth Trends</h3>
                    <div className="flex items-center gap-2">
                        <button className="px-3 py-1 rounded-lg text-sm font-medium transition-colors text-gray-500 hover:text-gray-700">
                            New Users
                        </button>
                        <button className="px-3 py-1 rounded-lg text-sm font-medium transition-colors text-gray-500 hover:text-gray-700">
                            Active Users
                        </button>
                        <button className="px-3 py-1 rounded-lg text-sm font-medium transition-colors text-gray-500 hover:text-gray-700">
                            Churned
                        </button>
                    </div>
                </div>
                <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                            <XAxis dataKey="name" stroke="#6b7280" />
                            <YAxis stroke="#6b7280" />
                            <Tooltip />
                            <Line
                                type="monotone"
                                dataKey="users"
                                stroke="#6D28D9"
                                strokeWidth={3}
                                dot={{ stroke: "#6D28D9", strokeWidth: 2, r: 4 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

const DeviceUsageChart = () => {
    const data = [
        { name: "Desktop", value: 45 },
        { name: "Mobile", value: 35 },
        { name: "Tablet", value: 20 },
    ];
    const COLORS = ["#6D28D9", "#E0BBE4", "#A4DE6C"];

    return (
        <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Device Usage</h3>
            <div className="h-48 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <ul className="flex justify-center mt-6 space-x-4">
                {data.map((entry, index) => (
                    <li key={`legend-${index}`} className="flex items-center space-x-2">
                        <span
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        ></span>
                        <span className="text-sm text-gray-600">
                            {entry.name} ({entry.value}%)
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

const UsersAnalytics = () => {
    return (
        <div className="min-h-screen flex flex-col lg:flex-row">
            
            <div className="flex-1 flex flex-col">
                
                <main className="flex-1 p-6 bg-gray-50 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <StatsCard
                            title="Total Users"
                            value="25.4K"
                            trend="+2.5%"
                            trendColor="text-green-500"
                            iconBg="bg-purple-600"
                            icon={<Users />}
                        />
                        <StatsCard
                            title="Revenue"
                            value="$54.3K"
                            trend="-0.8%"
                            trendColor="text-red-500"
                            iconBg="bg-indigo-600"
                            icon={<TrendingUp />}
                        />
                        <StatsCard
                            title="Subscriptions"
                            value="2.1K"
                            trend="+3.1%"
                            trendColor="text-green-500"
                            iconBg="bg-pink-600"
                            icon={<Tag />}
                        />
                        <StatsCard
                            title="Downloads"
                            value="8.4K"
                            trend="+1.2%"
                            trendColor="text-green-500"
                            iconBg="bg-yellow-500"
                            icon={<Download />}
                        />
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <UserGrowthChart />
                        <DeviceUsageChart />
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                            <GeoDistributionCard />
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default UsersAnalytics;
