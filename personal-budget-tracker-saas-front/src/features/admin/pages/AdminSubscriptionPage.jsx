import React from "react";
import { Card, CardContent } from "../../../core/components/ui/card";
import Button from "../../../core/components/ui/button";

import {
    Download,
    DollarSign,
    TrendingUp,
    ArrowUpRight,
    Target,
    Users,
    TrendingDown,
    Zap,
    Crown,
    Filter,
    EllipsisVertical,
} from "lucide-react";
import {
    Area,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
    AreaChart,
    PieChart,
    Pie,
    Cell,
} from "recharts";

const AdminSubscription = () => {
    const data = [
        { month: "Jan", Revenue: 24500, users: 800 },
        { month: "Feb", Revenue: 28750, users: 950 },
        { month: "Mar", Revenue: 32100, users: 1100 },
        { month: "Apr", Revenue: 35800, users: 1250 },
        { month: "May", Revenue: 39200, users: 1400 },
        { month: "Jun", Revenue: 42650, users: 1600 },
    ];
    const datachart = [
        { name: "Free", value: 45, color: "#e5e7eb" },
        { name: "Basic", value: 30, color: "#9810fa" },
        { name: "Pro", value: 20, color: "#4f39f6" },
        { name: "Premium", value: 5, color: "#7c3aed" },
    ];
    const renderLabel = ({ name, value, cx, cy }) => {
        let x, y, textAnchor, fillColor;

        switch (name) {
            case "Free":
                x = 175.64;
                y = 29.23;
                textAnchor = "start";
                fillColor = "#e5e7eb";
                break;
            case "Basic":
                x = 79.1;
                y = 186.8;
                textAnchor = "end";
                fillColor = "#9810fa";
                break;
            case "Pro":
                x = 218.8;
                y = 208.9;
                textAnchor = "start";
                fillColor = "#4f39f6";
                break;
            case "Premium":
                x = 258.8;
                y = 143.6;
                textAnchor = "start";
                fillColor = "#7c3aed";
                break;
            default:
                x = cx;
                y = cy;
                textAnchor = "middle";
                fillColor = "#fff";
        }

        return (
            <g className="recharts-layer">
                <text
                    cx={x}
                    cy={y}
                    stroke="none"
                    name={name}
                    alignmentBaseline="middle"
                    x={x}
                    y={y}
                    className="recharts-text recharts-pie-label-text"
                    textAnchor={textAnchor}
                    fill={fillColor}
                >
                    <tspan x={x} dy="0em">{`${name} ${value}%`}</tspan>
                </text>
            </g>
        );
    };
    const planDetails = [
        {
            name: "Free",
            percentage: "45%",
            price: null,
            color: "rgb(229, 231, 235)",
            icon: null,
        },
        {
            name: "Basic",
            percentage: "30%",
            price: "$9.99/mo",
            color: "rgb(152, 16, 250)",
            icon: null,
        },
        {
            name: "Pro",
            percentage: "20%",
            price: "$19.99/mo",
            color: "rgb(79, 57, 246)",
            icon: <Zap className="h-4 w-4 text-blue-500" />,
        },
        {
            name: "Premium",
            percentage: "5%",
            price: "$39.99/mo",
            color: "rgb(124, 58, 237)",
            icon: <Crown className="h-4 w-4 text-purple-500" />,
        },
    ];
    const PlanDetail = ({ name, percentage, price, color, icon }) => {
        return (
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }}></div>
                    <div className="flex items-center gap-2">
                        {icon && <div className="h-4 w-4">{icon}</div>}
                        <span className="text-sm text-gray-600">{name}</span>
                    </div>
                </div>
                <div className="text-right">
                    <span className="text-sm font-medium text-gray-900">{percentage}</span>
                    {price && <p className="text-xs text-gray-500">{price}</p>}
                </div>
            </div>
        );
    };
    const CustomerCard = ({ name, plan, revenue, date, status, initials, color }) => {
        return (
            <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                    <div
                        className={`w-10 h-10 bg-gradient-to-r ${color} rounded-full flex items-center justify-center`}
                    >
                        <span className="text-white font-medium text-sm">{initials}</span>
                    </div>
                    <div>
                        <p className="font-medium text-gray-900">{name}</p>
                        <p className="text-sm text-gray-500">
                            {plan} • {date}
                        </p>
                    </div>
                </div>
                <div className="text-right">
                    <p className="font-bold text-gray-900">{revenue}</p>
                    <span
                        className={`text-xs px-2 py-1 rounded-full ${status === "completed" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}`}
                    >
                        {status}
                    </span>
                </div>
            </div>
        );
    };

    const CustomerList = ({ title, data }) => {
        return (
            <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300">
                <div className="p-6 border-b border-gray-100">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold text-gray-900">{title}</h3>
                        <div className="flex items-center gap-2">
                            <button
                                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                                data-magicpath-id="102"
                                data-magicpath-path="AdminRevenueManagementPage.tsx"
                            >
                                <Filter className="lucide lucide-filter h-4 w-4" />
                            </button>
                            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                                <EllipsisVertical className="lucide lucide-ellipsis-vertical h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </div>
                <div className="p-6">
                    <div className="space-y-4">
                        {data.map((item, index) => (
                            <CustomerCard
                                key={index}
                                name={item.name}
                                plan={item.plan}
                                revenue={item.revenue}
                                date={item.date}
                                status={item.status}
                                initials={item.initials}
                                color={item.color}
                            />
                        ))}
                    </div>
                </div>
            </div>
        );
    };
    const topCustomers = [
        {
            name: "TechCorp Inc.",
            plan: "Enterprise Plan",
            revenue: "$2400",
            date: "2024-01-15",
            status: "completed",
            initials: "TI",
            color: "from-purple-600 to-indigo-600",
        },
        {
            name: "StartupXYZ",
            plan: "Pro Plan",
            revenue: "$1800",
            date: "2024-01-15",
            status: "completed",
            initials: "S",
            color: "from-purple-600 to-indigo-600",
        },
        {
            name: "Digital Agency",
            plan: "Premium Plan",
            revenue: "$1200",
            date: "2024-01-15",
            status: "completed",
            initials: "DA",
            color: "from-purple-600 to-indigo-600",
        },
        {
            name: "E-commerce Co.",
            plan: "Pro Plan",
            revenue: "$960",
            date: "2024-01-15",
            status: "completed",
            initials: "EC",
            color: "from-purple-600 to-indigo-600",
        },
        {
            name: "Media Group",
            plan: "Premium Plan",
            revenue: "$840",
            date: "2024-01-15",
            status: "completed",
            initials: "MG",
            color: "from-purple-600 to-indigo-600",
        },
    ];

    const recentTransactions = [
        {
            name: "John Smith",
            plan: "Pro Plan",
            revenue: "$19.99",
            date: "2024-01-15",
            status: "completed",
            initials: "JS",
            color: "from-green-600 to-green-400",
        },
        {
            name: "Sarah Johnson",
            plan: "Premium Plan",
            revenue: "$39.99",
            date: "2024-01-15",
            status: "completed",
            initials: "SJ",
            color: "from-green-600 to-green-400",
        },
        {
            name: "Mike Chen",
            plan: "Basic Plan",
            revenue: "$9.99",
            date: "2024-01-14",
            status: "completed",
            initials: "MC",
            color: "from-green-600 to-green-400",
        },
        {
            name: "Emily Davis",
            plan: "Pro Plan",
            revenue: "$19.99",
            date: "2024-01-14",
            status: "failed",
            initials: "ED",
            color: "from-red-600 to-red-400",
        },
        {
            name: "Alex Rodriguez",
            plan: "Premium Plan",
            revenue: "$39.99",
            date: "2024-01-13",
            status: "completed",
            initials: "AR",
            color: "from-green-600 to-green-400",
        },
    ];
    const cards = [
        {
            mainicon: DollarSign,
            sideicon: DollarSign,
            title: "Total Revenue",
            amount: "$42,650",
            change: "+18.2%",
            maincolor: "p-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600",
            sidecolor: "flex items-center gap-1 text-sm font-medium text-green-600",
        },
        {
            mainicon: TrendingUp,
            sideicon: ArrowUpRight,
            title: "Monthly Recurring Revenue",
            amount: "$38,420",
            change: "+22.1%",
            maincolor: "p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-600",
            sidecolor: "flex items-center gap-1 text-sm font-medium text-green-600",
        },
        {
            mainicon: Users,
            sideicon: ArrowUpRight,
            title: "Average Revenue Per User",
            amount: "$22.57",
            change: "+3.8%",
            maincolor: "p-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600",
            sidecolor: "flex items-center gap-1 text-sm font-medium text-green-600",
        },
        {
            mainicon: TrendingDown,
            sideicon: TrendingDown,
            title: "Total Revenue",
            amount: "2.3%",
            change: "-0.5%",
            maincolor: "p-3 rounded-xl bg-gradient-to-r from-orange-500 to-red-600",
            sidecolor: "flex items-center gap-1 text-sm font-medium text-red-600",
        },
    ];
    return (
        <>
            <section className="flex-1 bg-gray-50">
                {/* Main Content */}
                <div className="p-6 space-y-8 bg-gray-50 min-h-screen">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">
                                <span>Revenue Management</span>
                            </h1>
                            <p className="text-gray-600 mt-1">
                                <span>Track revenue performance and subscription analytics</span>
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <select className="px-4 py-2 bg-white border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                                <option value="1m">1 Month</option>
                                <option value="3m">3 Month</option>
                                <option value="6m">6 Month</option>
                                <option value="1y">1 Year</option>
                            </select>
                            <Button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-xl shadow-sm hover:shadow-md transition-all duration-200">
                                <Download className="lucide lucide-download h-4 w-4 text-gray-500" />

                                <span className="font-medium text-gray-700">Export</span>
                            </Button>
                            <Button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                                <Target className="lucide lucide-target h-5 w-5" />

                                <span className="font-medium">Set Goals</span>
                            </Button>
                        </div>
                    </div>
                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {cards.map((card, index) => (
                            <Card key={index}>
                                <CardContent>
                                    <div className="flex items-center justify-between mb-4">
                                        <div className={card.maincolor}>
                                            <card.mainicon className="lucide lucide-dollar-sign h-6 w-6 text-white" />
                                        </div>
                                        <div className={card.sidecolor}>
                                            <card.sideicon className="lucide lucide-arrow-up-right h-4 w-4" />
                                            <span>{card.change}</span>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-medium text-gray-600 mb-1">
                                            <span>{card.title}</span>
                                        </h3>
                                        <p className="text-2xl font-bold text-gray-900">
                                            <span>{card.amount}</span>
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* Chart Section */}
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                        <div className="xl:col-span-2">
                            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-xl font-bold text-gray-900">
                                        Revenue & User Growth
                                    </h3>
                                    <div className="flex items-center gap-2">
                                        <button className="px-3 py-1 rounded-lg text-sm font-medium transition-colors bg-purple-100 text-purple-700">
                                            <span>Revenue</span>
                                        </button>
                                        <button className="px-3 py-1 rounded-lg text-sm font-medium transition-colors text-gray-500 hover:text-gray-700">
                                            <span>Subscriptions</span>
                                        </button>
                                        <button className="px-3 py-1 rounded-lg text-sm font-medium transition-colors text-gray-500 hover:text-gray-700">
                                            <span>ARPU</span>
                                        </button>
                                    </div>
                                </div>

                                <div className="h-80">
                                    <ResponsiveContainer width="100%" height={320}>
                                        <AreaChart data={data}>
                                            <defs>
                                                <linearGradient
                                                    id="revenueGradient"
                                                    x1="0"
                                                    y1="0"
                                                    x2="0"
                                                    y2="1"
                                                >
                                                    <stop offset="0%" stopColor="#10b981" />
                                                    <stop offset="100%" stopColor="#059669" />
                                                </linearGradient>
                                            </defs>
                                            <XAxis dataKey="month" />
                                            <YAxis />
                                            <Tooltip />
                                            <Area
                                                type="monotone"
                                                dataKey="Revenue"
                                                stroke="#10b981"
                                                fill="url(#revenueGradient)"
                                            />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        </div>
                        {/* Pie Chart */}
                        <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300">
                            <h3 className="text-xl font-bold text-gray-900 mb-6">
                                <span>Plan Distribution</span>
                            </h3>
                            <div className="h-64">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart
                                        position="relative"
                                        cursor="default"
                                        width="100%"
                                        height="100%"
                                        maxHeight=" 256px"
                                        maxWidth="320px"
                                    >
                                        <Pie
                                            data={datachart}
                                            dataKey="value"
                                            nameKey="name"
                                            cx="50%"
                                            cy="50%"
                                            outerRadius={80}
                                            fill="#8884d8"
                                            label={renderLabel}
                                        >
                                            {datachart.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            {/* Plan Details Section */}
                            <div className="space-y-3 mt-4">
                                {planDetails.map((plan, index) => (
                                    <PlanDetail
                                        key={index}
                                        name={plan.name}
                                        percentage={plan.percentage}
                                        price={plan.price}
                                        color={plan.color}
                                        icon={plan.icon}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                        <CustomerList title="Top Customers" data={topCustomers} />
                        <CustomerList title="Recent Transactions" data={recentTransactions} />
                    </div>
                </div>
            </section>
        </>
    );
};
export default AdminSubscription;
