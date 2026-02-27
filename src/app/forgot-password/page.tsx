"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { TreePine, Mail, ArrowLeft, Check } from "lucide-react";
import { AuthProvider, useAuth } from "@/lib/auth";
import { HabitProvider } from "@/lib/habits";

function ForgotPasswordForm() {
    const { resetPassword } = useAuth();
    const [email, setEmail] = useState("");
    const [sent, setSent] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        await resetPassword(email);
        setSent(true);
        setLoading(false);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-forest-800 via-forest-900 to-forest-950 p-4">
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/3 left-1/3 w-72 h-72 bg-sage-500/8 rounded-full blur-3xl" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="relative w-full max-w-md"
            >
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-forest-800 to-forest-700 px-8 py-8 text-center">
                        <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-4">
                            <TreePine size={28} className="text-sage-300" />
                        </div>
                        <h1 className="text-2xl font-bold text-white">Reset Password</h1>
                        <p className="text-sage-400 text-sm mt-1">
                            {sent ? "Check your inbox" : "We'll send you a reset link"}
                        </p>
                    </div>

                    {/* Form */}
                    <div className="p-8">
                        {sent ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center py-4"
                            >
                                <div className="w-16 h-16 rounded-full bg-forest-100 flex items-center justify-center mx-auto mb-4">
                                    <Check size={28} className="text-forest-600" />
                                </div>
                                <h2 className="text-lg font-semibold text-forest-800 mb-2">Email Sent!</h2>
                                <p className="text-sm text-sage-500 mb-6">
                                    If an account exists for <strong>{email}</strong>, you&apos;ll receive
                                    a password reset link shortly.
                                </p>
                                <Link
                                    href="/login"
                                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-forest-700 text-white
                    rounded-xl text-sm font-medium hover:bg-forest-800 transition-colors"
                                >
                                    <ArrowLeft size={16} /> Back to Login
                                </Link>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label className="block text-sm font-medium text-forest-700 mb-1.5">
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <Mail
                                            size={16}
                                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sage-400"
                                        />
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="you@example.com"
                                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-cream-300 bg-cream-50
                        text-forest-900 placeholder:text-sage-400
                        focus:outline-none focus:ring-2 focus:ring-forest-500/30 focus:border-forest-500
                        transition-all text-sm"
                                            required
                                            id="forgot-email"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-3 bg-forest-700 text-white rounded-xl text-sm font-semibold
                    hover:bg-forest-800 transition-colors shadow-lg disabled:opacity-70
                    flex items-center justify-center gap-2"
                                    id="forgot-submit"
                                >
                                    {loading ? (
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        "Send Reset Link"
                                    )}
                                </button>

                                <p className="text-center text-sm text-sage-500">
                                    Remember your password?{" "}
                                    <Link
                                        href="/login"
                                        className="text-forest-600 hover:text-forest-800 font-semibold transition-colors"
                                    >
                                        Log In
                                    </Link>
                                </p>
                            </form>
                        )}
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

export default function ForgotPasswordPage() {
    return (
        <AuthProvider>
            <HabitProvider>
                <ForgotPasswordForm />
            </HabitProvider>
        </AuthProvider>
    );
}
