"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { TreePine, ArrowRight, Sparkles, Target, Flame } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { AuthProvider } from "@/lib/auth";
import { HabitProvider } from "@/lib/habits";

function HomePage() {
    const { user } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (user) {
            router.push("/dashboard");
        }
    }, [user, router]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-forest-800 via-forest-900 to-forest-950 text-white overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sage-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-forest-400/10 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10">
                {/* Header */}
                <header className="flex items-center justify-between px-6 md:px-12 py-6">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-sage-400/20 flex items-center justify-center">
                            <TreePine size={22} className="text-sage-300" />
                        </div>
                        <span className="text-xl font-bold tracking-tight">Evero</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => router.push("/login")}
                            className="px-5 py-2 text-sm font-medium text-sage-300 hover:text-white transition-colors"
                        >
                            Log In
                        </button>
                        <button
                            onClick={() => router.push("/signup")}
                            className="px-5 py-2.5 text-sm font-medium bg-white text-forest-800 rounded-xl hover:bg-cream-100 transition-colors shadow-lg"
                        >
                            Get Started
                        </button>
                    </div>
                </header>

                {/* Hero */}
                <main className="px-6 md:px-12 pt-16 md:pt-24 pb-20">
                    <div className="max-w-5xl mx-auto text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/10 text-sage-300 text-sm mb-8">
                                <Sparkles size={14} />
                                Grow your habits, nurture your life
                            </div>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
                        >
                            Your Digital Garden
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sage-300 via-forest-300 to-sage-400">
                                for Better Habits
                            </span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-lg md:text-xl text-sage-400 max-w-2xl mx-auto mb-10 leading-relaxed"
                        >
                            Track your habits, build streaks, and watch your personal Evergreen tree
                            grow as you become more consistent. Simple. Beautiful. Rewarding.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="flex items-center justify-center gap-4 flex-wrap"
                        >
                            <button
                                onClick={() => router.push("/signup")}
                                className="flex items-center gap-2 px-8 py-3.5 bg-white text-forest-800 rounded-2xl text-sm font-semibold
                  hover:bg-cream-100 transition-all shadow-2xl hover:shadow-3xl hover:scale-105"
                            >
                                Start Growing
                                <ArrowRight size={18} />
                            </button>
                            <button
                                onClick={() => router.push("/login")}
                                className="px-8 py-3.5 rounded-2xl text-sm font-semibold border border-white/20 text-sage-200
                  hover:bg-white/10 transition-all"
                            >
                                I Have an Account
                            </button>
                        </motion.div>
                    </div>

                    {/* Feature cards */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="max-w-4xl mx-auto mt-24 grid grid-cols-1 md:grid-cols-3 gap-6"
                    >
                        {[
                            {
                                icon: Target,
                                title: "Track Habits",
                                desc: "Simple daily check-ins with satisfying animations",
                            },
                            {
                                icon: Flame,
                                title: "Build Streaks",
                                desc: "Stay consistent and watch your streak counter climb",
                            },
                            {
                                icon: TreePine,
                                title: "Grow Your Tree",
                                desc: "Your Evergreen tree thrives as you build consistency",
                            },
                        ].map((feature, i) => (
                            <div
                                key={feature.title}
                                className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm
                  hover:bg-white/10 transition-all duration-300"
                            >
                                <feature.icon size={28} className="text-sage-300 mb-4" />
                                <h3 className="text-base font-semibold mb-2">{feature.title}</h3>
                                <p className="text-sm text-sage-400 leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </motion.div>
                </main>
            </div>
        </div>
    );
}

export default function Page() {
    return (
        <AuthProvider>
            <HabitProvider>
                <HomePage />
            </HabitProvider>
        </AuthProvider>
    );
}
