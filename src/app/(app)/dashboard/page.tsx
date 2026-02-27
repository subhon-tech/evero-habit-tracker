"use client";

import { motion } from "framer-motion";
import { AddHabitModal } from "@/components/AddHabitModal";
import { HabitHistoryGrid } from "@/components/HabitHistoryGrid";
import { ProgressChart } from "@/components/ProgressChart";
import { GrowthTree } from "@/components/GrowthTree";
import { Leaf, TrendingUp } from "lucide-react";
import { useHabits } from "@/lib/habits";

export default function DashboardPage() {
    const { habits, getCompletionRate, getTotalStreaks, getGrowthLevel, selectedDate } = useHabits();

    const completionRate = getCompletionRate(selectedDate);
    const totalStreaks = getTotalStreaks();
    const growthLevel = getGrowthLevel();
    const completedCount = habits.filter((h) => h.completions[selectedDate]).length;

    return (
        <div className="p-4 md:p-8 max-w-[1400px] mx-auto">


            {/* Progress & Weeks Bar Integrated Section */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="space-y-6"
            >
                {/* The "Weeks Bar" Header area with Progress */}
                <div className="bg-white rounded-3xl border border-cream-200 p-6 shadow-sm overflow-hidden relative">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                        <div className="flex-1">
                            <ProgressChart />
                        </div>

                        <div className="flex items-center gap-6 shrink-0 bg-sage-50/50 p-2 px-4 rounded-2xl border border-sage-100">
                            <div className="flex items-center gap-3">
                                <div className="text-right">
                                    <p className="text-[9px] font-black text-sage-400 uppercase tracking-widest">Growth</p>
                                    <p className="text-lg font-black text-forest-900">{growthLevel}%</p>
                                </div>
                                <div className="scale-50 origin-right translate-x-2">
                                    <GrowthTree level={growthLevel} />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 mb-4">
                        <div className="h-px flex-1 bg-cream-200" />
                        <span className="text-[10px] font-black text-sage-300 uppercase tracking-[0.2em]">Monthly Insights</span>
                        <div className="h-px flex-1 bg-cream-200" />
                    </div>

                    <HabitHistoryGrid />
                </div>

                {habits.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-20 text-center bg-white/50 border-2 border-dashed border-cream-200 rounded-3xl">
                        <p className="text-sage-400 font-bold mb-4">No data to display yet.</p>
                    </div>
                )}
            </motion.div>
        </div>
    );
}
