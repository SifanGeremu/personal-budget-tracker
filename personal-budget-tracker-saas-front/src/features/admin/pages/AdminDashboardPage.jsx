// src/features/admin/pages/AdminDashboardPage.jsx
import React from "react";
import { Card, CardContent } from "../../../core/components/ui/card";
import { Input } from "../../../core/components/ui/input";
import { Users, Activity, DollarSign, UserPlus, Search } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "../../../core/components/ui/table";

// RTK Query hooks
import { useGetUsersQuery } from "../api/adminUsersApi";
import { useGetRevenueStatsQuery } from "../api/adminRevenueApi";

export default function AdminDashboardPage() {
    const { data: users, isLoading: usersLoading } = useGetUsersQuery();
    const { data: stats, isLoading: statsLoading } = useGetRevenueStatsQuery();

    if (usersLoading || statsLoading) {
        return <div className="p-6">Loading...</div>;
    }

    const cards = [
        {
            icon: Users,
            title: "Total Users",
            amount: stats?.total_users || 0,
            change: stats?.userChange || "20%",
            color: "bg-[#0588E7] text-white p-2 rounded-lg",
        },
        {
            icon: Activity,
            title: "Active Users",
            amount: stats?.active_users || 0,
            change: stats?.userChange || "40%",
            color: "bg-[#00B25D] text-white p-2 rounded-lg",
        },
        {
            icon: DollarSign,
            title: "Monthly Revenue",
            amount: `$${stats?.monthly_revenue || 0}`,
            change: stats?.revenueChange || "50%",
            color: "bg-[#6D31F8] text-white p-2 rounded-lg",
        },
        // {
        //   icon: UserPlus,
        //   title: "New Signups",
        //   amount: stats?.new_signups || 0,
        //   change: stats?.signupChange || "0%",
        //   color: "bg-[#F54000] text-white p-2 rounded-lg",
        // },
        {
            icon: UserPlus,
            title: "Active Subscriptions",
            amount: stats?.active_subscriptions || 0,
            change: stats?.subscriptionChange || "0%",
            color: "bg-[#F54000] text-white p-2 rounded-lg",
        },
    ];

    return (
        <div className="flex h-screen bg-gray-100">
            <main className="flex-1 p-6 overflow-y-auto">
                {/* Stats Cards */}
                <div className="grid md:grid-cols-4 grid-cols-1 gap-4 mb-8">
                    {cards.map((card, index) => (
                        <Card key={index}>
                            <CardContent className="flex flex-col items-start">
                                <div className="flex justify-between w-full">
                                    <div className={card.color}>
                                        <card.icon />
                                    </div>
                                    <span className="text-green-600 text-xs">{card.change}</span>
                                </div>
                                <h3 className="text-sm text-gray-500 my-3">{card.title}</h3>
                                <p className="text-xl font-bold">{card.amount}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Table + Chart */}
                <div className="grid md:grid-cols-2 grid-cols-1 gap-3">
                    {/* Recent Users Table */}
                    <div className="bg-white py-6 shadow rounded-lg p-4">
                        <div className="px-6 flex justify-between">
                            <h3 className="text-lg font-semibold mb-4">Recent Users</h3>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/3 -translate-y-1/2 text-gray-400 w-6 h-6 mt-1" />
                                <Input type="text" placeholder="Search..." className="pl-10" />
                            </div>
                        </div>

                        <Table>
                            <TableHeader>
                                <TableRow className="bg-[#F9FAFB]">
                                    <TableHead>ID</TableHead>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead className="text-right">Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {users?.map((user) => (
                                    <TableRow key={user.id}>
                                        <TableCell className="font-medium py-5">
                                            {user.id}
                                        </TableCell>
                                        <TableCell>{user.name}</TableCell>
                                        <TableCell>{user.email}</TableCell>
                                        <TableCell className="text-right">{user.status}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>

                    {/* Revenue & User Growth Chart */}
                    <div className="bg-white p-6 shadow rounded-lg">
                        <h3 className="text-lg font-semibold mb-4">Revenue & User Growth</h3>
                        <ResponsiveContainer width="100%" height={350}>
                            <AreaChart data={stats}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="month" />
                                <YAxis />
                                <Tooltip />
                                <Area
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="#8b5cf6"
                                    fill="url(#colorRevenue)"
                                />
                                <Area
                                    type="monotone"
                                    dataKey="users"
                                    stroke="#22c55e"
                                    fill="url(#colorUsers)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </main>
        </div>
    );
}
