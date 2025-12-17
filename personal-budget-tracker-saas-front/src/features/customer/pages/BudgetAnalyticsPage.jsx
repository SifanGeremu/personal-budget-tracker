import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/core/components/ui/card";
import { DollarSign, TrendingDown, PiggyBank } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { useGetMonthlySummaryQuery } from "../api/analyticsApi";
import { PageLoader } from "@/core/components/LoadSpinner";
import { toast } from "react-toastify";

export default function BudgetAnalyticsPage() {
    const {
        data: summary,
        isLoading,
        error,
    } = useGetMonthlySummaryQuery({
        month: new Date().getMonth() + 1,
        year: new Date().getFullYear(),
    });

    const [monthlyTrends, setMonthlyTrends] = useState(null);

    useEffect(() => {
        if ((!summary && !isLoading) || error) {
            toast.error(error?.message || "Failed to fetch summary data");
        }

        if (summary && summary.trends) {
            // Use backend trends if available
            setMonthlyTrends(summary?.trends);
        } else {
            // fallback dummy data for chart
            setMonthlyTrends([
                { month: "Jan", income: 0, expenses: 0 },
                { month: "Feb", income: 0, expenses: 0 },
                { month: "Mar", income: 0, expenses: 0 },
                { month: "Apr", income: 0, expenses: 0 },
                { month: "May", income: 0, expenses: 0 },
                { month: "Jun", income: 0, expenses: 0 },
            ]);
        }
    }, [summary, isLoading, error]);

    // Show loading
    if (isLoading) return <PageLoader />;

    // Show error if fetch fails
    if (error)
        return <div className="p-6 text-red-500">Error loading data: {JSON.stringify(error)}</div>;

    // Cards with default fallback values
    const cards = [
        {
            icon: DollarSign,
            title: "Total Income",
            amount: parseFloat(summary.income ?? 0).toFixed(2),
            color: "text-green-500 bg-green-100 p-2 rounded-lg",
        },
        {
            icon: TrendingDown,
            title: "Total Expense",
            amount: parseFloat(summary.expenses ?? 0).toFixed(2),
            color: "text-red-500 bg-red-100 p-2 rounded-lg",
        },
        {
            icon: PiggyBank,
            title: "Net Savings",
            amount: parseFloat(summary.net ?? 0).toFixed(2),
            color: "text-blue-500 bg-blue-100 p-2 rounded-lg",
        },
    ];

    return (
        <main className="min-h-screen bg-[#F4F8FD] p-6">
            <div className="max-w-7xl mx-auto">
                {/* Cards */}
                <div className="grid md:grid-cols-3 grid-cols-1 gap-4 mb-8">
                    {cards.map((card, index) => {
                        const Icon = card.icon;
                        return (
                            <Card key={index}>
                                <CardContent className="flex flex-col items-start">
                                    <div className="flex justify-between w-full mb-6">
                                        <div className={card.color}>
                                            <Icon />
                                        </div>
                                    </div>
                                    <h3 className="text-sm text-gray-500">{card.title}</h3>
                                    <p className="text-xl font-bold">${card.amount}</p>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>

                {/* Monthly Trends */}
                {monthlyTrends && monthlyTrends.length > 0 && (
                    <div className="bg-white rounded-2xl shadow p-6">
                        <h2 className="text-lg font-semibold text-slate-800 mb-4">
                            Income vs Expenses
                        </h2>
                        <div style={{ width: "100%", height: 300 }}>
                            <ResponsiveContainer>
                                <BarChart
                                    data={monthlyTrends}
                                    margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                                >
                                    <XAxis dataKey="month" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Bar dataKey="income" fill="#22c55e" radius={[6, 6, 0, 0]} />
                                    <Bar dataKey="expenses" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}
