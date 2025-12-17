import { z } from "zod";

export const registerationSchema = z
    .object({
        firstname: z
            .string()
            .min(3, "First name must be at least 3 characters")
            .max(20, "First name cannot exceed 20 characters"),
        lastname: z
            .string()
            .min(3, "Last name must be at least 3 characters")
            .max(20, "Last name cannot exceed 20 characters"),
        email: z.string().email("Invalid email address"),
        password: z
            .string()
            .min(8, "Password must be at least 8 characters")
            .max(255, "Password is too long"),

        password_confirmation: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"],
    });

export const loginSchema = z.object({
    email: z.string().email(),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .max(255, "Password is too long"),
    remember: z.boolean().optional(),
});

export const forgotPasswordSchema = z.object({
    email: z.string().email(),
});

export const resetPasswordSchema = z
    .object({
        password: z
            .string()
            .min(8, "Password must be at least 8 characters")
            .max(255, "Password is too long"),

        password_confirmation: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"],
    });
