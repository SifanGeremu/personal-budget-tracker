import React, { useState } from "react";
import { Search, UserCheck, Users } from "lucide-react";

import UsersTable from "../components/UsersTable";

import Select from "@/core/components/Select";
import { useGetUsersQuery } from "../api/adminUsersApi";

const UserManagementPage = () => {
    const [filters, setFilters] = useState({ status: "", subscription: "", search: "" });
    const { data: users = [], isLoading, isError, error } = useGetUsersQuery();

    const activeUsers = users?.filter((user) => user?.profile?.status === "active");

    const filteredUsers = users.filter((user) => {
        const userProfile = user.profile;
        return Object.entries(filters).every(([key, value]) => {
            if (!value || value.toLowerCase() == "all") return true; // skip empty filters

            // special case for "search" to match multiple fields
            if (key === "search") {
                return (
                    userProfile.name?.toLowerCase().includes(value.toLowerCase()) ||
                    userProfile.email?.toLowerCase().includes(value.toLowerCase())
                );
            }

            // normal filters
            return userProfile[key]?.toString().toLowerCase() == value.toLowerCase();
        });
    });

    return (
        <main className="flex-1 bg-gray-50">
            <div className="p-6 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">
                            <span>User Management</span>
                        </h1>
                        <p className="text-gray-600 mt-1">
                            <span>Manage and monitor all platform users</span>
                        </p>
                    </div>
                    <div className="flex gap-4">
                        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-blue-100 rounded-lg">
                                    <Users className="h-5 w-5 text-blue-600" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-gray-900">
                                        {users.length}
                                    </p>
                                    <p className="text-sm text-gray-600">Total Users</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-green-100 rounded-lg">
                                    <UserCheck className="h-5 w-5 text-green-600" />
                                </div>

                                <div>
                                    <p className="text-2xl font-bold text-gray-900">
                                        {activeUsers.length}
                                    </p>
                                    <p className="text-sm text-gray-600">Active Users</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <Filters filters={filters} setFilters={setFilters} />

                <UsersTable users={filteredUsers} isLoading={isLoading} />
            </div>
        </main>
    );
};

export default UserManagementPage;

import { SUBSCRIPTIONS } from "@/core/constants/subscriptions";
import { STATUSES } from "@/core/constants/statuses";
import { objectToArray } from "@/core/lib/utils";

const Filters = ({ filters, setFilters }) => {
    const handleChange = (e) => {
        const { name, value } = e.currentTarget;
        const newFilter = { ...filters, [name]: value };
        setFilters(newFilter);
    };

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex flex-col sm:flex-row sm:items-cente gap-4">
                <div className="flex-2 grow-3 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                        name="search"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                        type="text"
                        placeholder="Search users by name or email..."
                        value={filters["search"]}
                        onChange={handleChange}
                    />
                </div>

                <Select
                    name="status"
                    value={filters["status"]}
                    choices={["All", ...objectToArray(STATUSES)]}
                    handleChange={handleChange}
                    placeholder="-- Select status --"
                    />
                <Select
                    name="subscription"
                    value={filters["subscription"]}
                    choices={["All", ...objectToArray(SUBSCRIPTIONS)]}
                    handleChange={handleChange}
                    placeholder="-- Select subscription --"
                />
            </div>
        </div>
    );
};
