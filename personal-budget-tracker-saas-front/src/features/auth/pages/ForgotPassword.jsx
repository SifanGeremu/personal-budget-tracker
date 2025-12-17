import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail } from "lucide-react";
import { ROUTES } from "@/routes/routePaths";
import { useForgotPasswordMutation } from "@/features/auth/api/authApi";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema } from "../validations/authSchema";
import { toast } from "react-toastify";
import AuthProvider from "../components/AuthProvider";

const ForgotPassword = () => {
    const [forgotPassword, { isLoading }] = useForgotPasswordMutation();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({ resolver: zodResolver(forgotPasswordSchema) });

    const onSubmit = async (data) => {
        try {
            await forgotPassword(data).unwrap();
            toast.success("Forget request sent successfully \n Check your email.");
            window.open("https://mail.google.com", "_blank")
        } catch (err) {
            console.log("abel is here" , err)
            toast.error(err.details || err.message || "Error sending forget request");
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
                                    Forgot password
                                </h1>
                                <p className="text-slate-600">
                                    Enter your email to receive a reset link
                                </p>
                            </div>
                        </div>
                        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
                            <div className="space-y-2">
                                <label
                                    htmlFor="email"
                                    className="block text-sm font-medium text-slate-700"
                                >
                                    Email address
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors border-slate-300"
                                        placeholder="Enter your email"
                                        required
                                        {...register("email")}
                                    />
                                </div>
                                {errors.email && (
                                    <p className="text-red-500 text-sm">{errors.email.message}</p>
                                )}
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={isLoading}
                            >
                                {isLoading ? "Sending..." : "Send reset link"}
                            </button>
                        </form>
                    </div>
                </div>
                <AuthProvider />
            </div>
        </div>
    );
};

export default ForgotPassword;
