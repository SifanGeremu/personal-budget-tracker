import React from "react";
import { Link } from "react-router-dom";
import { authActions } from "@/features/auth/store/authSlice";
import { useLazyGetCurrentUserQuery, useLoginMutation } from "@/features/auth/api/authApi";
import { ROUTES } from "@/routes/routePaths";
import { Mail } from "lucide-react";
import AuthProvider from "../components/AuthProvider";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../validations/authSchema";
import PasswordInput from "../components/PasswordInput";
import { useDispatch } from "react-redux";

const LoginForm = () => {
    const dispatch = useDispatch();
    const [login, { isLoading }] = useLoginMutation();
    const [ getCurrentUser ] = useLazyGetCurrentUserQuery();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({ resolver : zodResolver(loginSchema) });

    const onSubmit = async (data) => {
        try {
            const res = await login(data).unwrap();

            // store tokens
            dispatch(authActions.setTokens(res));

            // fetch fresh user after login
            const userRes = await getCurrentUser().unwrap();
            dispatch(authActions.setUser(userRes));

            toast.success("Logged in successfully");
        } catch (err) {
            toast.error(err?.message || "Login Failed");
        }
    };

    return (
        <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 p-8">
                    <div className="space-y-6">
                        <div className="text-center space-y-2">
                            <h1 className="text-3xl font-bold text-slate-900">
                                <span>Welcome back</span>
                            </h1>
                            <p className="text-slate-600">
                                <span>Sign in to your account to continue</span>
                            </p>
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
                                        {...register("email")}
                                    />
                                </div>
                                {errors.email && (
                                    <p className="text-red-500 text-sm">{errors.email.message}</p>
                                )}
                            </div>

                            <PasswordInput errors={errors} {...register("password")} />

                            <div className="flex items-center justify-between">
                                <div className="flex gap-2">
                                    <input
                                        id="remember"
                                        className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                        type="checkbox"
                                        name="remember"
                                        {...register("remember")}
                                    />
                                    <label htmlFor="remember" className="text-sm text-slate-600">
                                        Remember me
                                    </label>
                                </div>

                                <Link
                                    to={ROUTES.AUTH.forgotPassword}
                                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                                >
                                    Forgot password?
                                </Link>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={isLoading}
                            >
                                <span>{isLoading ? "Signing in..." : "Sign in"}</span>
                            </button>
                        </form>

                        <div className="text-center">
                            <p className="text-slate-600">
                                Don't have an account?
                                <Link
                                    to={ROUTES.AUTH.register}
                                    className="text-blue-600 hover:text-blue-700 font-semibold mx-1 cursor-pointer"
                                >
                                    Register
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>

                <AuthProvider />
            </div>
        </main>
    );
};

export default LoginForm;
