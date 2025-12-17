import { Link } from "react-router-dom";
import { PenLine, Trash2 } from "lucide-react";
import { TRANSACTION_TYPES } from "@/core/constants/transactionTypes";
import { useGetCategoriesQuery } from "../api/categoryApi";
import { findInArray } from "@/core/lib/utils";

const currency = {
    label: "USD",
    sign: "$",
};

const TransactionRow = ({ transaction }) => {
    const { data: categories } = useGetCategoriesQuery();
    const category = findInArray(categories, { id: transaction.category_id }, "name");

    console.log({ categories });

    return (
        <div className="flex flex-col gap-4 relative p-6 hover:bg-slate-50 transition-colors duration-200 hover:">
            <div className=" flex items-center gap-3 justify-between">
                <div className="flex items-center gap-3 flex-1">
                    <div className="w-full flex flex-col gap-2 min-w-0 outlie-2">
                        <div className="w-full flex items-center justify-between">
                            <div className="flex gap-4 min-w-0 max-w-3/4">
                                <TransactionIcon
                                    transaction_type={transaction.type.toLowerCase()}
                                />
                                <h3
                                    className="flex gap-4 items-center font-semibold text-slate-900 truncate"
                                    title={transaction.note}
                                >
                                    {transaction.note}
                                </h3>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="grow-1 max-xs:text-sm font-bold text-emerald-600">
                                    <TransactionAmount
                                        transaction_type={transaction.type.toLowerCase()}
                                        amount={parseFloat(transaction.amount)}
                                    />
                                </span>
                                <div className="max-xs:hidden flex items-center gap-2">
                                    <EditTransactionButton
                                        transactionId={transaction.id}
                                        className="hover:text-blue-600 hover:bg-blue-100"
                                    />
                                    <DeleteTransactionButton
                                        transactionId={transaction.id}
                                        className=""
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm text-slate-700">
                            <span>
                                Category:
                                {category ? (
                                    <span className="font-medium mx-1">{category}</span>
                                ) : (
                                    "Unknown"
                                )}
                            </span>
                            <span>{readableDate(transaction.transaction_date)}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="xs:hidden flex gap-2">
                <EditTransactionButton
                    transactionId={transaction.id}
                    className=" grow-1 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-center"
                />
                <DeleteTransactionButton
                    transactionId={transaction.id}
                    className="grow-1 bg-red-600 hover:bg-red-400 hover:text-white text-white text-center"
                />
            </div>
        </div>
    );
};

export default TransactionRow;

import { useDeleteTransactionMutation } from "../api/transactionApi";
import { readableDate } from "@/core/utils/Date";
import { toast } from "react-toastify";

const DeleteTransactionButton = ({ transactionId, className }) => {
    const [deleteTransaction, { isLoading, isError, error }] = useDeleteTransactionMutation();

    const handleDelete = async () => {
        try {
            await deleteTransaction(transactionId).unwrap();
            toast.success("Transaction deleted successfully!");
        } catch (err) {
            toast.error(err?.data?.message || "Failed to delete transaction");
        }
    };

    return (
        <button
            className={`flex justify-center items-center gap-2 p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200 cursor-pointer disabled:bg-gray-400 disabled:text-gray-200 disabled:cursor-not-allowed ${className}`}
            title="Delete transaction"
            onClick={handleDelete}
            disabled={isLoading}
        >
            <Trash2 className="w-4 h-4 text-inherit" />
            <span className="xs:hidden">Delete</span>
        </button>
    );
};

const EditTransactionButton = ({ transactionId, className }) => {
    return (
        <Link
            to={`/transactions/edit/${transactionId}`}
            title="Edit transaction"
            className={`p-2 flex justify-center gap-2 items-center text-slate-400  rounded-lg transition-colors duration-200 cursor-pointer ${className}`}
        >
            <PenLine className="w-4 h-4 text-inherit" />
            <span className="xs:hidden">Edit</span>
        </Link>
    );
};

const TransactionIcon = ({ transaction_type }) => {
    const transactionType = TRANSACTION_TYPES[transaction_type];
    const Icon = transactionType.icon;

    return (
        <div className="max-xs:hidden flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-50 border-emerald-200 border sm:rounded-xl sm:w-12 sm:h-12">
            {Icon && <Icon className={`w-4 h-4 sm:w-6 sm:h-6 ${transactionType.color}`} />}
        </div>
    );
};

const TransactionAmount = ({ amount, transaction_type }) => {
    const color = TRANSACTION_TYPES[transaction_type].color;
    return (
        <span className={`font-bold ${color}`}>
            {TRANSACTION_TYPES[transaction_type].sign}
            {amount}
            {currency.sign}
        </span>
    );
};
