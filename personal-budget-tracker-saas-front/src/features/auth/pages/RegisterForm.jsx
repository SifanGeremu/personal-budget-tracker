import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { User, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/routes/routePaths";
import { registerationSchema } from "../validations/authSchema";
import { useLoginMutation, useRegisterMutation } from "../api/authApi";
import { toast } from "react-toastify";
import { zodResolver } from "@hookform/resolvers/zod";
import AuthProvider from "../components/AuthProvider";
import PasswordInput from "../components/PasswordInput";
import { useDispatch } from "react-redux";
import { authActions } from "../store/authSlice";

const RegisterForm = () => {
    const dispatch = useDispatch();
    const [registerMutation, { isLoading }] = useRegisterMutation();
    const [login] = useLoginMutation();
    const [agreedToTerms, setAgreedToTerms] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(registerationSchema),
    });

    const onSubmit = async (data) => {
        try {
            // 1. Get CSRF Cookie
            await fetch("http://127.0.0.1:8000/sanctum/csrf-cookie", {
                credentials: "include",
            });

            // 2. Combine first + last name
            const name = `${data.firstname} ${data.lastname}`;
            const payload = { ...data, name };

            // 3. Register
            const response = await registerMutation(payload).unwrap();
            toast.success("Registered Successfully!");
            dispatch(authActions.setUser(response.data.user));

            // 4. Auto-login
            const res = await login({ email: data.email, password: data.password }).unwrap();
            dispatch(authActions.setTokens(res));
        } catch (err) {
            toast.error(err?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 p-8">
                    <div className="space-y-6">
                        {/* Header */}
                        <div className="flex flex-col justify-center items-center mb-6">
                            <h1 className="text-3xl font-bold text-slate-900">Create account</h1>
                            <p className="text-slate-600">
                                Join us and start managing your finances
                            </p>
                        </div>

                        {/* Form */}
                        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
                            {/* First + Last Name */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label
                                        htmlFor="firstname"
                                        className="block text-sm font-medium text-slate-700"
                                    >
                                        First name
                                    </label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                        <input
                                            id="firstname"
                                            type="text"
                                            placeholder="First name"
                                            className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors border-slate-300 ${
                                                errors.firstname ? "border-red-500" : ""
                                            }`}
                                            {...register("firstname")}
                                        />
                                    </div>
                                    {errors.firstname && (
                                        <p className="text-red-500 text-sm">
                                            {errors.firstname.message}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <label
                                        htmlFor="lastname"
                                        className="block text-sm font-medium text-slate-700"
                                    >
                                        Last name
                                    </label>
                                    <input
                                        id="lastname"
                                        type="text"
                                        placeholder="Last name"
                                        className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors border-slate-300 ${
                                            errors.lastname ? "border-red-500" : ""
                                        }`}
                                        {...register("lastname")}
                                    />
                                    {errors.lastname && (
                                        <p className="text-red-500 text-sm">
                                            {errors.lastname.message}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Email */}
                            <div className="space-y-2">
                                <label
                                    htmlFor="email"
                                    className="block text-sm font-medium text-slate-700"
                                >
                                    Email address
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                    <input
                                        id="email"
                                        type="email"
                                        placeholder="Enter your email"
                                        className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors border-slate-300 ${
                                            errors.email ? "border-red-500" : ""
                                        }`}
                                        {...register("email")}
                                    />
                                </div>
                                {errors.email && (
                                    <p className="text-red-500 text-sm">{errors.email.message}</p>
                                )}
                            </div>

                            {/* Password */}
                            <PasswordInput
                                label="Password"
                                name="password"
                                id="password"
                                placeholder="Enter your password"
                                {...register("password")}
                            />

                            {/* Confirm Password */}
                            <PasswordInput
                                label="Confirm Password"
                                name="password_confirmation"
                                id="password_confirmation"
                                placeholder="Enter password again"
                                {...register("password_confirmation")} // Fixed: was "password"
                            />

                            {/* Terms */}
                            <div className="flex items-start gap-3">
                                <input
                                    id="terms"
                                    type="checkbox"
                                    className="mt-1 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                                    required
                                />
                                <label htmlFor="terms" className="block text-sm text-slate-600">
                                    I agree to the
                                    <a
                                        href="#"
                                        className="text-blue-600 hover:text-blue-700 font-medium mx-1"
                                    >
                                        Terms of Service
                                    </a>
                                    and
                                    <a
                                        href="#"
                                        className="text-blue-600 hover:text-blue-700 font-medium mx-1"
                                    >
                                        Privacy Policy
                                    </a>
                                </label>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={!agreedToTerms || isLoading}
                                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? "Creating..." : "Create account"}
                            </button>
                        </form>

                        {/* Sign in link */}
                        <div className="text-center">
                            <p className="text-slate-600">
                                Already have an account?{" "}
                                <Link
                                    to={ROUTES.AUTH.login}
                                    className="text-blue-600 hover:text-blue-700 font-semibold"
                                >
                                    Login
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
                <AuthProvider />
            </div>
        </div>
    );
};

export default RegisterForm;
