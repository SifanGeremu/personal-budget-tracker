import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Lock } from "lucide-react";
import { ROUTES } from "@/routes/routePaths";
import { useResetPasswordMutation } from "@/features/auth/api/authApi";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resetPasswordSchema } from "../validations/authSchema";
import { toast } from "react-toastify";
import AuthProvider from "../components/AuthProvider";
import PasswordInput from "../components/PasswordInput";

const ResetPassword = () => {
    const navigate = useNavigate();
    const [resetPassword, { isLoading }] = useResetPasswordMutation();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(resetPasswordSchema),
    });

    const onSubmit = async (data) => {
        try {
            await resetPassword(data);
            toast.success("Password reset successfully");
            navigate(ROUTES.AUTH.login);
        } catch (err) {
            toast.error(err.details || err.message || "Error reseting password");
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 p-8">
                    <div className="space-y-6">
                        <div className="flex items-center gap-3 mb-6">
                            <Link
                                to={ROUTES.AUTH.login}
                                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                            >
                                <ArrowLeft className="w-5 h-5 text-slate-600" />
                            </Link>
                            <div>
                                <h1 className="text-3xl font-bold text-slate-900">
                                    Reset password
                                </h1>
                                <p className="text-slate-600">Enter the new password to renew</p>
                            </div>
                        </div>
                        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
                            <PasswordInput
                                label="New Password"
                                name="password"
                                placeholder="Enter your password"
                                errors={errors}
                                {...register("password")}
                            />
                            <PasswordInput
                                label="Confirm Password"
                                name="password_confirmation"
                                placeholder="Enter password again"
                                errors={errors}
                                {...register("password_confirmation")}
                            />
                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={isLoading}
                            >
                                {isLoading ? "Setting..." : "Set new password"}
                            </button>
                        </form>
                    </div>
                </div>
                <AuthProvider />
            </div>
        </div>
    );
};

export default ResetPassword;
