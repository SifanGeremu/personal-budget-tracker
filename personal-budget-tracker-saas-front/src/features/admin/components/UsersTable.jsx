import React, { useState } from "react";
import { TriangleAlert, UserX } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/routes/routePaths";

// Tailwind classes for statuses and subscriptions
const statusColors = {
    active: "bg-green-100 text-green-800",
    suspended: "bg-red-100 text-red-800",
    inactive: "bg-gray-200 text-gray-800",
};

const subscriptionColors = {
    free: "bg-blue-100 text-blue-800",
    basic: "bg-indigo-100 text-indigo-800",
    premium: "bg-purple-100 text-purple-800",
};

// Single stat component
const UserStat = ({ label, value }) => (
    <div className="flex flex-col items-center sm:text-center">
        <p className="text-xs text-gray-500 sm:hidden">{label}</p>
        <p className="text-sm font-medium text-gray-900">{value}</p>
    </div>
);

// Header component
const TableHeader = () => (
    <div className="hidden sm:grid bg-gray-50 px-6 py-3 border-b border-gray-200 grid-cols-[3fr_1fr_1.5fr_1.5fr_1fr] gap-4 items-center text-sm font-medium text-gray-500">
        <div className="flex items-center gap-4">Users</div>
        <div className="text-center">Transactions</div>
        <div className="text-center">Total Spent</div>
        <div className="text-center">Status</div>
        <div className="text-right">Joined</div>
    </div>
);

// Footer component
const TableFooter = ({ usersCount, selectedUsersCount }) => (
    <div className="bg-gray-50 px-6 py-3 border-b border-gray-200 items-center text-sm font-medium text-gray-500">
        <div className="flex gap-4">
            <p>{usersCount} Users</p>
            <p>{selectedUsersCount} Selected</p>
        </div>
    </div>
);

// Single user row
const UserRow = ({ user, isSelected, onSelect }) => (
    <div className="p-4 hover:bg-gray-50 transition-colors border-b border-gray-200">
        <div className="grid grid-cols-1 sm:grid-cols-[3fr_1fr_1.5fr_1.5fr_1fr] gap-4 items-center">
            {/* User info */}
            <div className="flex items-center gap-4 overflow-hidden">
                <input
                    type="checkbox"
                    className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500 mt-2 md:mt-0"
                    checked={isSelected}
                    onChange={() => onSelect(user.id)}
                    aria-label={`Select user ${user.name}`}
                />
                <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-medium text-sm">{user.initials}</span>
                </div>
                <div className="flex-1 min-w-0">
                    <Link
                        to={ROUTES.ADMIN.userDetail.replace(":id", user.id)}
                        className="font-medium text-gray-900 truncate"
                        title={user.name}
                    >
                        {user.name}
                    </Link>
                    <p className="text-sm text-gray-500 truncate" title={user.email}>
                        {user.email}
                    </p>
                </div>
            </div>

            {/* Stats */}
            <UserStat label="Transactions" value={user.totalTransactions} />
            <UserStat
                label="Total Spent"
                value={user?.totalSpent?.toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                })}
            />

            {/* Status & Subscription */}
            <div className="flex flex-col gap-2 justify-center items-center">
                <span
                    className={`px-3 py-1 text-xs font-medium rounded-full ${subscriptionColors[user.subscription]}`}
                >
                    {user.subscription}
                </span>
                <span
                    className={`px-3 py-1 text-xs font-medium rounded-full ${statusColors[user.status]}`}
                >
                    {user.status}
                </span>
            </div>

            {/* Joined */}
            <div className="text-right">
                <p className="text-sm text-gray-900">
                    {new Date(user.joinDate).toLocaleDateString()}
                </p>
                <p className="text-xs text-gray-500">Joined</p>
            </div>
        </div>
    </div>
);

export default function UsersTable({ users }) {
    const [selectedUserIds, setSelectedUserIds] = useState(new Set());

    const handleSelect = (id) => {
        setSelectedUserIds((prev) => {
            const newSet = new Set(prev);
            newSet.has(id) ? newSet.delete(id) : newSet.add(id);
            return newSet;
        });
    };

    const handleSelectAll = () => {
        selectedUserIds.size === users.length
            ? setSelectedUserIds(new Set())
            : setSelectedUserIds(new Set(users.map((u) => u.id)));
    };

    const handleBulkAction = (action) => {
        setSelectedUserIds(new Set());
        console.log(action)
    };

    const isSelectedAll = selectedUserIds.size === users.length && users.length > 0;
    const isAnySelected = selectedUserIds.size > 0;

    return (
        <div className="flex justify-center max-h-screen">
            <div className="w-full max-w-9xl bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full">
                {/* Bulk action header */}
                <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between flex-shrink-0">
                    <div className="flex items-center gap-4">
                        <input
                            type="checkbox"
                            className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                            checked={isSelectedAll}
                            onChange={handleSelectAll}
                            aria-label="Select all users"
                        />
                        <span className="text-sm font-medium text-gray-700">Select all</span>
                    </div>

                    {/* Toggle Bulk Actions */}
                    {isAnySelected && (
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => handleBulkAction("Suspended")}
                                className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-yellow-800 bg-yellow-100 rounded-md hover:bg-yellow-200"
                            >
                                <TriangleAlert className="h-4 w-4" />
                                Suspend Selected
                            </button>
                            <button
                                onClick={() => handleBulkAction("Deleted")}
                                className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-red-700 bg-red-100 rounded-md hover:bg-red-200"
                            >
                                <UserX className="h-4 w-4" />
                                Delete Selected
                            </button>
                        </div>
                    )}
                </div>

                <TableHeader />

                {/* User Rows */}
                <div className="flex-1 overflow-auto">
                    {users.length === 0 ? (
                        <p className="flex items-center justify-center text-center p-4 m-4 text-lg text-gray-400">
                            No users yet
                        </p>
                    ) : (
                        users.map((user) => {
                            const passUser = { id: user.id, ...user.profile, ...user.stats };
                            return (
                                <UserRow
                                    key={user.id}
                                    user={passUser}
                                    isSelected={selectedUserIds.has(user.id)}
                                    onSelect={handleSelect}
                                />
                            );
                        })
                    )}
                </div>

                <TableFooter usersCount={users.length} selectedUsersCount={selectedUserIds.size} />
            </div>
        </div>
    );
}
