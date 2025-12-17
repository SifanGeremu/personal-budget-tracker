import React from "react";
import { Link } from "react-router-dom";
import { DollarSign, ChevronLeft, Calendar, CassetteTape, PiggyBank } from "lucide-react";

import { dateParser } from "@/core/utils/Date";
import { ROUTES } from "@/routes/routePaths";
import { TRANSACTION_TYPES } from "@/core/constants/transactionTypes";

import { capitalize } from "lodash";
import Select from "@/core/components/Select";

import { useGetCategoriesQuery } from "../api/categoryApi";

const TransactionForm = ({ mode, isLoading, transaction, setTransaction, handleSubmit }) => {
    const { data: categories } = useGetCategoriesQuery();

    console.log({ categories });

    const handleChange = ({ currentTarget }) => {
        const { name, value } = currentTarget;
        const newTransaction = { ...transaction, [name]: value };
        setTransaction(newTransaction);
    };

    return (
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200/50 overflow-hidden">
            <form className="p-8 space-y-8" onSubmit={handleSubmit}>
                <Link
                    to={ROUTES.CUSTOMER.transactions}
                    className="flex items-center gap-2 w-fit text-slate-600 hover:text-slate-900 transition-colors duration-200 mb-4"
                >
                    <ChevronLeft className="left w-5 h-5" />
                    Back to transactions
                </Link>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-slate-700">Amount</label>
                        <div className="relative">
                            <input
                                type="number"
                                step="0.01"
                                placeholder="0.00"
                                name="amount"
                                min="0.01"
                                className="w-full pl-12 pr-4 py-4 text-lg font-semibold rounded-2xl border-2 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-slate-200 border-slate-200 bg-slate-50 focus:border-slate-400 focus:bg-white"
                                value={transaction.amount}
                                onChange={handleChange}
                            />
                            <DollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-slate-700">
                            Transaction Type
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                            {Object.entries(TRANSACTION_TYPES).map(([key, type]) => {
                                const Icon = type.icon;
                                const isSelected =
                                    transaction.type.toLowerCase() == key.toLowerCase();

                                return (
                                    <button
                                        key={key}
                                        type="button"
                                        className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-slate-200 hover:border-slate-300 ${isSelected ? " border-slate-400 bg-slate-100 shadow-md" : "bg-white border-slate-200 "}`}
                                        name="type"
                                        value={key}
                                        onClick={handleChange}
                                    >
                                        <Icon className={` w-5 h-5 mb-1 ${type.color}`} />
                                        <span className="text-xs font-medium text-slate-700">
                                            {capitalize(key)}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-slate-700">
                            Category
                        </label>
                        <Select
                            name="category_id"
                            choices={categories}
                            icon={CassetteTape}
                            handleChange={handleChange}
                            value={transaction.category_id}
                            valueField="id"
                            labelField="name"
                            placeholder="-- Select Category --"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-slate-700">Date</label>
                        <div className="relative">
                            <input
                                className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-slate-200 border-slate-200 bg-slate-50 focus:border-slate-400 focus:bg-white"
                                type="date"
                                name="date"
                                value={dateParser(transaction.transaction_date)}
                                onChange={handleChange}
                            />
                            <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                        </div>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-700">
                        Note
                        <span className="text-slate-400 font-normal"> (optional)</span>
                    </label>
                    <textarea
                        placeholder="Add a note about this transaction..."
                        rows="4"
                        className="w-full px-4 py-4 rounded-2xl border-2 border-slate-200 bg-slate-50 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-slate-200 focus:border-slate-400 focus:bg-white resize-none"
                        name="note"
                        value={transaction.note}
                        onChange={handleChange}
                    ></textarea>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Link
                        to={ROUTES.CUSTOMER.transactions}
                        className="flex-1 px-8 py-4 text-center rounded-2xl border-2 border-slate-200 bg-white text-slate-700 font-semibold hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-slate-200"
                    >
                        Cancel
                    </Link>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="flex-1 px-8 py-4 rounded-2xl font-semibold transition-all duration-200 focus:outline-none focus:ring-4 flex items-center justify-center gap-2 bg-black text-white cursor-pointer disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed"
                    >
                        {mode === "add" ? "Add Transaction" : "Update Transaction"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default TransactionForm;
