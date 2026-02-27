"use client";

import { motion } from "framer-motion";
import { BarChart3, Flame, Calendar, TrendingUp, Award, Target } from "lucide-react";
import { useHabits } from "@/lib/habits";

export default function AnalyticsPage() {
    const { habits, getWeeklyData, getMonthlyData, getTotalStreaks, getCompletionRate } = useHabits();
    const weeklyData = getWeeklyData();
    const monthlyData = getMonthlyData();
    const totalStreaks = getTotalStreaks();

    // Find the best streak
    const bestStreak = habits.reduce((max, h) => Math.max(max, h.streak), 0);

    // Calculate 7-day average completion rate
    const today = new Date();
    let totalRate = 0;
    for (let i = 0; i < 7; i++) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        totalRate += getCompletionRate(d.toISOString().split("T")[0]);
    }
    const avgRate = habits.length > 0 ? Math.round(totalRate / 7) : 0;

    // Total completions
    const totalCompletions = habits.reduce(
        (sum, h) => sum + Object.values(h.completions).filter(Boolean).length,
        0
    );

    // Max value for weekly chart scale
    const maxWeekly = Math.max(...weeklyData.map((d) => d.total), 1);

    return (
        <div className="p-4 md:p-8 max-w-4xl mx-auto">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h1 className="text-2xl md:text-3xl font-bold text-forest-900 tracking-tight">
                    Analytics
                </h1>
                <p className="text-sm text-sage-500 mt-1">
                    Your habit insights and progress over time
                </p>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-8"
            >
                {[
                    { icon: Target, label: "Total Habits", value: habits.length, color: "text-forest-600" },
                    { icon: Award, label: "Best Streak", value: `${bestStreak}d`, color: "text-amber-600" },
                    { icon: TrendingUp, label: "7-Day Avg", value: `${avgRate}%`, color: "text-sage-600" },
                    { icon: Flame, label: "Total Check-ins", value: totalCompletions, color: "text-rose-500" },
                ].map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 + i * 0.05 }}
                        className="p-4 rounded-2xl bg-white border border-cream-200 shadow-sm"
                    >
                        <stat.icon size={18} className={`${stat.color} mb-2`} />
                        <p className="text-2xl font-bold text-forest-800">{stat.value}</p>
                        <p className="text-xs text-sage-400 mt-0.5">{stat.label}</p>
                    </motion.div>
                ))}
            </motion.div>

            {/* Weekly Bar Chart */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-2xl border border-cream-200 shadow-sm p-6 mb-6"
            >
                <div className="flex items-center gap-2 mb-6">
                    <BarChart3 size={18} className="text-forest-600" />
                    <h2 className="text-lg font-semibold text-forest-800">Last 7 Days</h2>
                </div>

                <div className="flex items-end gap-3 h-48">
                    {weeklyData.map((day, i) => {
                        const pct = day.total > 0 ? (day.completed / day.total) * 100 : 0;
                        return (
                            <div key={i} className="flex-1 flex flex-col items-center gap-2">
                                <span className="text-xs font-medium text-forest-700">
                                    {day.completed}
                                </span>
                                <div className="w-full bg-cream-100 rounded-xl overflow-hidden flex-1 flex items-end">
                                    <motion.div
                                        className="w-full rounded-xl"
                                        style={{
                                            background: pct > 0
                                                ? `linear-gradient(180deg, #338a55 0%, #236e42 100%)`
                                                : "transparent",
                                        }}
                                        initial={{ height: "0%" }}
                                        animate={{ height: `${pct}%` }}
                                        transition={{ delay: 0.3 + i * 0.05, type: "spring", stiffness: 60 }}
                                    />
                                </div>
                                <span className="text-xs text-sage-400 font-medium">{day.day}</span>
                            </div>
                        );
                    })}
                </div>
            </motion.div>

            {/* Monthly Overview */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-2xl border border-cream-200 shadow-sm p-6 mb-6"
            >
                <div className="flex items-center gap-2 mb-6">
                    <Calendar size={18} className="text-forest-600" />
                    <h2 className="text-lg font-semibold text-forest-800">Monthly Overview</h2>
                </div>

                <div className="space-y-4">
                    {monthlyData.map((week, i) => {
                        const pct = week.total > 0 ? Math.round((week.completed / week.total) * 100) : 0;
                        return (
                            <div key={i}>
                                <div className="flex items-center justify-between mb-1.5">
                                    <span className="text-sm text-forest-700 font-medium">{week.week}</span>
                                    <span className="text-sm text-sage-500">{pct}%</span>
                                </div>
                                <div className="h-2.5 bg-cream-100 rounded-full overflow-hidden">
                                    <motion.div
                                        className="h-full rounded-full"
                                        style={{
                                            background: `linear-gradient(90deg, #236e42, #53a672)`,
                                        }}
                                        initial={{ width: "0%" }}
                                        animate={{ width: `${pct}%` }}
                                        transition={{ delay: 0.4 + i * 0.1, type: "spring", stiffness: 60 }}
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </motion.div>

            {/* Per-habit breakdown */}
            {habits.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-white rounded-2xl border border-cream-200 shadow-sm p-6"
                >
                    <div className="flex items-center gap-2 mb-6">
                        <Flame size={18} className="text-amber-500" />
                        <h2 className="text-lg font-semibold text-forest-800">Habit Streaks</h2>
                    </div>

                    <div className="space-y-3">
                        {habits
                            .sort((a, b) => b.streak - a.streak)
                            .map((habit) => {
                                const totalDays = Object.values(habit.completions).filter(Boolean).length;
                                return (
                                    <div
                                        key={habit.id}
                                        className="flex items-center gap-3 p-3 rounded-xl bg-cream-50 border border-cream-200"
                                    >
                                        <span className="text-lg">{habit.icon || "✨"}</span>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-forest-800 truncate">
                                                {habit.name}
                                            </p>
                                            <p className="text-xs text-sage-400">{totalDays} total check-ins</p>
                                        </div>
                                        <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200">
                                            <Flame size={12} className="text-amber-500" />
                                            <span className="text-xs font-bold text-amber-700">
                                                {habit.streak}d
                                            </span>
                                        </div>
                                    </div>
                                );
                            })}
                    </div>
                </motion.div>
            )}
        </div>
    );
}
