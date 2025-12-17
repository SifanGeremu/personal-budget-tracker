import { Activity, TrendingDown, TrendingUp, UserMinus, UserPlus, Users } from "lucide-react";

const StatsCards  = ()=>{
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-600">
                        <Users className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex items-center gap-1 text-sm font-medium text-green-600">
                        <TrendingUp className="h-4 w-4" />
                        <span>+18.2%</span>
                    </div>
                </div>
                <div>
                    <h3 className="text-sm font-medium text-gray-600 mb-1">
                        <span>Total Users</span>
                    </h3>
                    <p className="text-2xl font-bold text-gray-900">
                        <span>12,847</span>
                    </p>
                </div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600">
                        <UserPlus className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex items-center gap-1 text-sm font-medium text-green-600">
                        <TrendingUp className="h-4 w-4" />
                        <span>+24.1%</span>
                    </div>
                </div>
                <div>
                    <h3 className="text-sm font-medium text-gray-600 mb-1">
                        <span>New Users</span>
                    </h3>
                    <p className="text-2xl font-bold text-gray-900">
                        <span>2,156</span>
                    </p>
                </div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600">
                        <Activity className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex items-center gap-1 text-sm font-medium text-green-600">
                        <TrendingUp className="h-4 w-4" />

                        <span>+12.5%</span>
                    </div>
                </div>
                <div>
                    <h3 className="text-sm font-medium text-gray-600 mb-1">
                        <span>Active Users</span>
                    </h3>
                    <p className="text-2xl font-bold text-gray-900">
                        <span>8,923</span>
                    </p>
                </div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-r from-red-500 to-pink-600">
                        <UserMinus className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex items-center gap-1 text-sm font-medium text-red-600">
                        <TrendingDown className="h-4 w-4" />

                        <span>-0.8%</span>
                    </div>
                </div>
                <div>
                    <h3 className="text-sm font-medium text-gray-600 mb-1">
                        <span>Churn Rate</span>
                    </h3>
                    <p className="text-2xl font-bold text-gray-900">
                        <span>2.3%</span>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default StatsCards;