import React, { useState } from "react";
import { Link } from "react-router-dom";
import { DollarSign, Plus, Search } from "lucide-react";
import TransactionRow from "../components/TransactionRow";

import { useGetTransactionsQuery } from "../api/transactionApi";
import { ROUTES } from "@/routes/routePaths";
import { ComponentLoader } from "@/core/components/LoadSpinner";
import Select from "@/core/components/Select";
import { TRANSACTION_TYPES } from "@/core/constants/transactionTypes";
import { sortByDate } from "@/core/utils/Date";

const TransactionsPage = () => {
    const { data: transactions = [], isLoading } = useGetTransactionsQuery();

    
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");

    const filteredTransactions = transactions
        .filter(
            (transaction) =>
                search === "" || transaction.note.toLowerCase().includes(search.toLowerCase())
        )
        .filter((transaction) => filter === "all" || filter === transaction.type.toLowerCase());

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
            <div className="max-w+-6xl mx-auto">
                <div className="bg-white rounded-3xl shadow-xl border border-slate-200/50 overflow-hidden mb-8">
                    <div className="bg-gradient-to-r from-slate-900 to-slate-800 px-8 py-12 text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-2xl mb-6">
                            <DollarSign className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-3xl font-bold text-white mb-2">Transaction Manager</h1>
                        <p className="text-slate-300">Manage your financial transactions</p>
                    </div>
                </div>
                <div className="space-y-6">
                    <Link
                        to={ROUTES.CUSTOMER.addTransaction}
                        className="flex items-center justify-self-end gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-colors duration-200 font-semibold"
                    >
                        <Plus className="w-5 h-5" />
                        Add Transaction
                    </Link>
                    <div className="bg-white rounded-2xl shadow-lg border border-slate-200/50 p-6">
                        <div className="flex flex-col items-end gap-4 lg:flex-row-reverse">
                            <div className="w-full flex flex-col sm:flex-row gap-4 flex-1">
                                <div className="relative flex-1">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                                    <input
                                        placeholder="Search transactions..."
                                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300 focus:border-slate-400"
                                        type="text"
                                        value={search}
                                        onChange={(e) => setSearch(e.currentTarget.value)}
                                    />
                                </div>
                                <Select
                                    name="transactionType"
                                    value={filter}
                                    choices={["all", ...Object.keys(TRANSACTION_TYPES)]}
                                    handleChange={(e) => setFilter(e.currentTarget.value)}
                                    placeholder="-- Transaction Types -- "
                                />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl shadow-lg border border-slate-200/50 ">
                        <div className="divide-y divide-slate-100">
                            {isLoading && <ComponentLoader />}
                            {!isLoading && filteredTransactions.length === 0 ? (
                                <p className="m-4 text-center font-medium text-lg text-slate-400">
                                    No Transactions Yet
                                </p>
                            ) : (
                                !isLoading &&
                                sortByDate(filteredTransactions, "transaction_date", "desc").map((transaction) => (
                                    <TransactionRow
                                        transaction={transaction}
                                        key={transaction.id}
                                    />
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TransactionsPage;
