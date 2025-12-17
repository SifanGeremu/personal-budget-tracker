import { Card, CardContent } from "@/core/components/ui/card";
import { LucideSearch, DollarSign, TrendingUp, TrendingDown, PlusIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { PageLoader, ComponentLoader } from "@/core/components/LoadSpinner";
import { ROUTES } from "@/routes/routePaths";
import { readableDate, sortByDate } from "@/core/utils/Date";

// RTK Query hooks
import { useGetTransactionsQuery } from "../api/transactionApi";
import { useGetCategoriesQuery } from "../api/categoryApi";
import { useGetBillsQuery } from "../api/billsApi";
import { useGetBudgetsQuery } from "../api/budgetApi";

export default function DashboardPage() {
    const user = useSelector((state) => state.auth.user);

    const { data: transactionsData, isLoading: transactionsLoading } = useGetTransactionsQuery();
    const { data: categoriesData, isLoading: categoriesLoading } = useGetCategoriesQuery({
        type: "categories",
    });
    const { data: billsData, isLoading: billsLoading } = useGetBillsQuery();
    const { data: budgetsData, isLoading: budgetsLoading } = useGetBudgetsQuery();

    // Fallback for undefined data
    const transactions = Array.isArray(transactionsData) ? transactionsData : [];
    const categories = Array.isArray(categoriesData) ? categoriesData : [];
    const bills = Array.isArray(billsData) ? billsData : [];
    const budgets = Array.isArray(budgetsData) ? budgetsData : [];

    if (transactionsLoading || categoriesLoading || billsLoading || budgetsLoading) {
        return <PageLoader />;
    }

    // Calculations
    const income = transactions
        .filter((t) => (t?.amount ?? 0) > 0)
        .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);

    const expenses = transactions
        .filter((t) => (t?.amount ?? 0) < 0)
        .reduce((sum, t) => sum + Math.abs(parseFloat(t.amount || 0)), 0);

    const balance = transactions.reduce((sum, t) => sum + parseFloat(t?.amount || 0), 0);

    const cards = [
        {
            icon: DollarSign,
            title: "Current Balance",
            amount: balance,
            change: "20%",
            color: "bg-gradient-to-r from-green-500 to-emerald-600 text-white p-2 rounded-lg",
        },
        {
            icon: TrendingUp,
            title: "Monthly Income",
            amount: income,
            change: "5%",
            color: "text-white bg-gradient-to-r from-blue-500 to-cyan-600 p-2 rounded-lg",
        },
        {
            icon: TrendingDown,
            title: "Monthly Expenses",
            amount: expenses,
            change: "2.5%",
            color: "text-white bg-gradient-to-r from-purple-600 to-indigo-600 p-2 rounded-lg",
        },
    ];

    return (
        <div className="flex h-screen bg-gray-100">
            <main className="flex-1 p-6">
                {/* Header */}
                <header className="flex flex-col items-center justify-between gap-4 pb-6">
                    <div className="flex flex-col">
                        <h1 className="text-3xl font-bold text-gray-900">
                            Welcome back, {user?.name || "User"}!
                        </h1>
                        <p className="text-gray-600 mt-1">
                            Here's your financial overview for today
                        </p>
                    </div>
                    <div className="flex items-center gap-3 w-full">
                        <div className="relative flex-1">
                            <input
                                type="text"
                                placeholder="Search..."
                                className="w-full py-3 px-8 pl-12 border border-gray-400 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                            />
                            <LucideSearch className="h-5 w-5 absolute top-1/2 -translate-y-1/2 left-4" />
                        </div>
                        <Link
                            to={ROUTES.CUSTOMER.addTransaction}
                            className="justify-end bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-3 flex items-center gap-2 rounded-xl"
                        >
                            <PlusIcon className="h-5 w-5" /> Add Transaction
                        </Link>
                    </div>
                </header>

                {/* Stats Cards */}
                <div className="grid md:grid-cols-3 grid-cols-1 gap-4 mb-8">
                    {cards.map((card, idx) => (
                        <Card key={idx}>
                            <CardContent className="flex flex-col items-start">
                                <div className="flex justify-between w-full mb-6">
                                    <div className={card.color}>
                                        <card.icon />
                                    </div>
                                    <span className="text-green-600 text-xs">{card.change}</span>
                                </div>
                                <h3 className="text-sm text-gray-500">{card.title}</h3>
                                <p className="text-xl font-bold">${card.amount}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Transactions, Bills, Budget */}
                <div className="grid md:grid-cols-3 grid-cols-1 gap-6 mt-8">
                    <div className="col-span-2">
                        <div className="flex flex-col items-center bg-white shadow rounded-lg p-4 space-y-3">
                            <div className="flex items-center justify-between w-full border-b pb-2">
                                <h3 className="text-lg font-semibold mb-4">Recent Transactions</h3>
                            </div>

                            {transactions.length === 0 && (
                                <p className="text-gray-500 text-center p-4">
                                    No transactions yet.
                                </p>
                            )}

                            {transactions.length > 0 &&
                                sortByDate(transactions, "transaction_date", "desc")
                                    .slice(0, 5)
                                    .map((t) => {
                                        const category = categories.find(
                                            (c) => c?.id === t?.category_id
                                        );
                                        return (
                                            <div
                                                key={t?.id}
                                                className="flex justify-between border-b pb-2 px-4 w-full"
                                            >
                                                <div>
                                                    <p className="font-medium">
                                                        {t?.note || "No note"}
                                                    </p>
                                                    <span className="flex items-center gap-1 text-gray-500">
                                                        <span className="text-sm">
                                                            {category?.name || "Unknown"}
                                                        </span>{" "}
                                                        •
                                                        <span className="text-xs">
                                                            {readableDate(t?.transaction_date)}
                                                        </span>
                                                    </span>
                                                </div>
                                                <span
                                                    className={
                                                        t?.amount > 0
                                                            ? "text-green-600"
                                                            : "text-red-500"
                                                    }
                                                >
                                                    {t?.amount > 0
                                                        ? `+$${t.amount}`
                                                        : `-$${Math.abs(t?.amount || 0)}`}
                                                </span>
                                            </div>
                                        );
                                    })}
                            <Link to={ROUTES.CUSTOMER.transactions} className="text-purple-600">
                                View All Transactions
                            </Link>
                        </div>
                    </div>

                    {/* Bills & Budget */}
                    <div className="space-y-6">
                        {/* Bills */}
                        <div className="bg-white shadow rounded-lg p-4 space-y-3">
                            <h3 className="text-lg font-semibold mb-4">Upcoming Bills</h3>
                            {bills.length === 0 ? (
                                <p className="text-gray-500 text-center p-4">No upcoming bills.</p>
                            ) : (
                                bills.map((b) => (
                                    <div key={b?.id} className="flex justify-between items-center">
                                        <div>
                                            <p className="font-medium">{b?.title || "Untitled"}</p>
                                            <span className="text-xs text-gray-500">
                                                Due {b?.due || "-"}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="font-semibold">${b?.amount ?? 0}</span>
                                            <span
                                                className={`text-xs px-2 py-1 rounded-full ${
                                                    b?.status === "pending"
                                                        ? "bg-yellow-100 text-yellow-600"
                                                        : "bg-green-100 text-green-600"
                                                }`}
                                            >
                                                {b?.status || "unknown"}
                                            </span>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Budget Progress */}
                        <div className="bg-white shadow rounded-lg p-4 space-y-3">
                            <h3 className="text-lg font-semibold mb-4">Budget Progress</h3>
                            {budgets.length === 0 ? (
                                <p className="text-gray-500 text-center p-4">No budget progress.</p>
                            ) : (
                                budgets.map((budget) => (
                                    <div key={budget?.id}>
                                        <p className="flex justify-between text-sm">
                                            {budget?.category || "Unknown"}{" "}
                                            <span>
                                                ${budget?.spent ?? 0} / ${budget?.limit ?? 0}
                                            </span>
                                        </p>
                                        <div className="h-2 bg-gray-200 rounded-full">
                                            <div
                                                className="h-2 bg-purple-600 rounded-full"
                                                style={{
                                                    width: `${((budget?.spent ?? 0) / (budget?.limit ?? 1)) * 100}%`,
                                                }}
                                            ></div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
