import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { DollarSign } from "lucide-react";
import { useUpdateTransactionMutation } from "../api/transactionApi";
import { useGetTransactionsQuery, useGetTransactionQuery } from "../api/transactionApi";

import TransactionForm from "@/features/customer/components/TransactionForm";
import { getCurrentDate } from "@/core/utils/Date";
import { ROUTES } from "@/routes/routePaths";

const initialState = {
    amount: "",
    type: "",
    transaction_date: getCurrentDate(),
    category: "",
    account: "",
    note: "",
};

const EditTransactionPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    // fetch current transaction
    const {data : transactions } = useGetTransactionsQuery();
    let { data: currentTransaction, isLoading, isError, error } = useGetTransactionQuery(id);

    currentTransaction = transactions.find(tx => tx.id == id);

    // update transaction mutation
    const [
        updateTransaction,
        { isLoading: isUpdateLoading, isError: isUpdateError, error: updateError },
    ] = useUpdateTransactionMutation();

    // local state for form
    const [transaction, setTransaction] = useState(currentTransaction || initialState);

    useEffect(() => {
        if (currentTransaction) {
            setTransaction(currentTransaction);
        }
    }, [currentTransaction]);

    useEffect(() => {
        if (!isLoading && !currentTransaction) {
            toast.error("Transaction not found");
        }
    },[isLoading, currentTransaction]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await updateTransaction({ id, transaction }).unwrap();
            toast.success("Transaction updated successfully!");
            navigate(ROUTES.CUSTOMER.transactions);
        } catch (err) {
            toast.error(err?.data?.message || "Failed to update transaction");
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
                        <h1 className="text-3xl font-bold text-white mb-2">Edit Transaction</h1>
                        <p className="text-slate-300">Enter your transaction details below</p>
                    </div>
                </div>
                <TransactionForm
                    mode="edit"
                    initialData={transaction}
                    isLoading={isLoading || isUpdateLoading}
                    transaction={transaction}
                    setTransaction={setTransaction}
                    handleSubmit={handleSubmit}
                />
            </div>
        </div>
    );
};

export default EditTransactionPage;
