import React, { useState, forwardRef } from "react";
import { Lock, Eye } from "lucide-react";

const PasswordInput = forwardRef(
    (
        {
            label = "Password",
            name = "password",
            placeholder = "Enter your password",
            errors = {},
            ...rest
        },
        ref
    ) => {
        const [showPassword, setShowPassword] = useState(false);

        return (
            <div className="space-y-2">
                <label htmlFor={name} className="block text-sm font-medium text-slate-700">
                    {label}
                </label>
                <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                        id={name}
                        ref={ref}
                        name={name}
                        type={showPassword ? "text" : "password"}
                        className={`w-full pl-10 pr-12 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors border-slate-300 ${errors[name] ? "border-red-500" : ""}`}
                        placeholder={placeholder}
                        {...rest}
                    />
                    <button
                        type="button"
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        onClick={() => setShowPassword((prev) => !prev)}
                    >
                        <Eye className="w-5 h-5" />
                    </button>
                </div>
                {errors[name] && <p className="text-red-500 text-sm">{errors[name].message}</p>}
            </div>
        );
    }
);

export default PasswordInput;
