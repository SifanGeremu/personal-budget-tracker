import React, { useState } from "react";
import TransactionForm from "@/features/customer/components/TransactionForm";
import { DollarSign } from "lucide-react";
import { getCurrentDate } from "@/core/utils/Date";
import { ROUTES } from "@/routes/routePaths";
import { useCreateTransactionMutation } from "../api/transactionApi";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

const initialState = {
    amount: "",
    type: "",
    transaction_date: getCurrentDate(),
    category: "",
    note: "",
};

const AddTransactionPage = () => {
    const navigate = useNavigate();
    const [createTransaction, { isLoading }] = useCreateTransactionMutation();
    const [transaction, setTransaction] = useState(initialState);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await createTransaction(transaction).unwrap();
            toast.success(
                <div className="flex flex-col gap-2">
                    <span>Transaction added successfully!</span>
                    <div className="flex gap-2 justify-end mt-1">
                        <button
                            className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-500"
                            onClick={() => {
                                setTransaction(initialState); // reset form
                                toast.dismiss(); // close toast
                            }}
                        >
                            Add Another
                        </button>
                        <button
                            className="bg-gray-600 text-white px-3 py-1 rounded hover:bg-gray-500"
                            onClick={() => {
                                navigate(ROUTES.CUSTOMER.transactions); // go to transactions page
                                toast.dismiss();
                            }}
                        >
                            Go to Transactions
                        </button>
                    </div>
                </div>,
                { autoClose: false } // keeps toast open until user clicks
            );
        } catch (err) {
            toast.error(err.message || "Failed to add transaction");
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
                <div className="bg-white rounded-3xl shadow-xl border border-slate-200/50 overflow-hidden mb-8">
                    <div className="bg-gradient-to-r from-slate-900 to-slate-800 px-8 py-12 text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-2xl mb-6">
                            <DollarSign className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-3xl font-bold text-white mb-2">Add Transaction</h1>
                        <p className="text-slate-300">Enter your transaction details below</p>
                    </div>
                </div>
                <TransactionForm
                    mode="add"
                    isLoading={isLoading}
                    transaction={transaction}
                    setTransaction={setTransaction}
                    handleSubmit={handleSubmit}
                />
            </div>
        </div>
    );
};

export default AddTransactionPage;
