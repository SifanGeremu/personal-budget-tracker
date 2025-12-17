import { Activity, TrendingUp, TrendingDown, DollarSign, CreditCard } from "lucide-react";

const Stats = ({ data }) => {
    const avgTransaction = (data.totalSpent / data.totalTransactions).toFixed(2);

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-blue-100 rounded-xl">
                        <Activity className="h-6 w-6 text-blue-600" />
                    </div>
                    <TrendingUp className="h-4 w-4 text-green-600" />
                </div>
                <p className="text-2xl font-bold text-gray-900">{data.totalTransactions}</p>
                <p className="text-sm text-gray-600">Total Transactions</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-green-100 rounded-xl">
                        <DollarSign className="h-6 w-6 text-green-600" />
                    </div>
                    <TrendingUp className="h-4 w-4 text-green-600" />
                </div>
                <p className="text-2xl font-bold text-gray-900">
                    ${data.totalSpent.toLocaleString()}
                </p>
                <p className="text-sm text-gray-600">Total Spent</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-purple-100 rounded-xl">
                        <CreditCard className="h-6 w-6 text-purple-600" />
                    </div>
                    <TrendingDown className="h-4 w-4 text-red-600" />
                </div>
                <p className="text-2xl font-bold text-gray-900">$2,890.50</p>
                <p className="text-sm text-gray-600">This Month</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-orange-100 rounded-xl">
                        <TrendingUp className="h-6 w-6 text-orange-600" />
                    </div>
                    <TrendingUp className="h-4 w-4 text-green-600" />
                </div>
                <p className="text-2xl font-bold text-gray-900">${avgTransaction}</p>
                <p className="text-sm text-gray-600">Avg Transaction</p>
            </div>
        </div>
    );
};

export default Stats;