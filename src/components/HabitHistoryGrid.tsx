"use client";

import { useHabits, Habit } from "@/lib/habits";
import { Check, Sparkles } from "lucide-react";
import { useState } from "react";

export function HabitHistoryGrid() {
    const { habits, toggleHabit, addHabit } = useHabits();
    const [isSeeding, setIsSeeding] = useState(false);

    const seedData = () => {
        setIsSeeding(true);

        // Add a few interesting habits if empty
        if (habits.length < 3) {
            addHabit({ name: "Morning Meditation", description: "10 mins", color: "#84B179", icon: "🧘" });
            addHabit({ name: "Drink Water", description: "2L daily", color: "#A2CB8B", icon: "💧" });
            addHabit({ name: "Deep Work", description: "2 hours focus", color: "#237227", icon: "💻" });
        }

        setTimeout(() => setIsSeeding(false), 1000);
    };

    // Get current month info
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days = Array.from({ length: daysInMonth }, (_, i) => new Date(year, month, i + 1));

    // Colors provided by user
    const weekColors = [
        "#84B179", // Week 1
        "#A2CB8B", // Week 2
        "#237227", // Week 3 (Dark green - needs white text)
        "#C7EABB", // Week 4
        "#84B179", // Week 5 (Repeating week 1 if exists)
    ];

    const monthWeeks: { days: Date[], label: string, color: string }[] = [];

    for (let i = 0; i < days.length; i += 7) {
        monthWeeks.push({
            days: days.slice(i, i + 7),
            label: `WEEK ${Math.floor(i / 7) + 1}`,
            color: weekColors[Math.floor(i / 7)] || weekColors[0]
        });
    }

    const dayName = (date: Date) => date.toLocaleDateString("en-US", { weekday: "short" }).substring(0, 3);
    const dateStr = (date: Date) => date.toISOString().split("T")[0];

    // Helper to determine text color based on background
    const getTextColor = (hex: string) => {
        return hex === "#237227" ? "text-white" : "text-forest-900";
    };

    return (
        <div className="w-full bg-white rounded-2xl border border-cream-200 overflow-hidden shadow-sm mb-8 relative">
            {/* Quick Actions Bar */}
            <div className="flex items-center justify-between px-4 py-2 bg-sage-50/30 border-b border-cream-100">
                <span className="text-[9px] font-black text-sage-400 uppercase tracking-widest">Interactive Archive</span>
                <button
                    onClick={seedData}
                    disabled={isSeeding}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-cream-200 text-[10px] font-bold text-forest-700 hover:shadow-sm hover:border-forest-300 transition-all disabled:opacity-50"
                >
                    <Sparkles size={10} className="text-amber-500" />
                    {isSeeding ? "Seeding..." : "Quick Starter"}
                </button>
            </div>

            <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full border-collapse text-[10px]">
                    <thead>
                        {/* Week Headers */}
                        <tr>
                            <th className="sticky left-0 z-20 bg-cream-50/50 border-b border-cream-200 py-1.5 px-3 text-left font-black text-forest-800 uppercase tracking-widest">
                                Daily Habits
                            </th>
                            {monthWeeks.map((week, idx) => (
                                <th
                                    key={idx}
                                    colSpan={week.days.length}
                                    style={{ backgroundColor: week.color }}
                                    className={`py-1.5 border-b border-cream-200 font-black uppercase tracking-widest ${getTextColor(week.color)}`}
                                >
                                    {week.label}
                                </th>
                            ))}
                        </tr>
                        {/* Day Names */}
                        <tr className="bg-cream-50/50">
                            <th className="sticky left-0 z-20 bg-cream-50 border-r border-b border-cream-200"></th>
                            {days.map((day, idx) => (
                                <th key={idx} className="py-2 px-1 border-b border-l border-cream-100 font-bold text-sage-500 italic">
                                    {dayName(day)}
                                </th>
                            ))}
                        </tr>
                        {/* Day Numbers */}
                        <tr className="bg-cream-50/50">
                            <th className="sticky left-0 z-20 bg-cream-50 border-r border-b border-cream-200"></th>
                            {days.map((day, idx) => (
                                <th key={idx} className="py-2 px-1 border-b border-l border-cream-100 font-black text-forest-900">
                                    {day.getDate()}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {habits.map((habit) => (
                            <tr key={habit.id} className="group hover:bg-sage-50/30 transition-colors">
                                <td className="sticky left-0 z-10 bg-white border-r border-b border-cream-100 py-2 px-3 font-bold text-forest-800 group-hover:bg-sage-50/30 truncate max-w-[120px]">
                                    {habit.name}
                                </td>
                                {days.map((day, idx) => {
                                    const completed = habit.completions[dateStr(day)];
                                    const weekIdx = Math.floor(idx / 7);
                                    const weekColor = weekColors[weekIdx] || weekColors[0];

                                    return (
                                        <td key={idx} className="border-b border-l border-cream-50 py-2 px-1 text-center align-middle">
                                            <div className="flex justify-center items-center w-full h-full">
                                                <button
                                                    onClick={() => toggleHabit(habit.id, dateStr(day))}
                                                    style={{
                                                        backgroundColor: completed ? weekColor : "transparent",
                                                        borderColor: completed ? weekColor : "#E2E8F0"
                                                    }}
                                                    className={`
                                                        w-4 h-4 rounded-[4px] border transition-all duration-300 flex items-center justify-center group/check
                                                        ${completed ? "shadow-inner" : "border-cream-200 hover:border-forest-300"}
                                                    `}
                                                >
                                                    {completed ? (
                                                        <Check
                                                            size={10}
                                                            strokeWidth={4}
                                                            className={weekColor === "#237227" ? "text-white" : "text-forest-900/80"}
                                                        />
                                                    ) : (
                                                        <div className="w-1 h-1 rounded-full bg-forest-100 opacity-0 group-hover/check:opacity-100 transition-opacity" />
                                                    )}
                                                </button>
                                            </div>
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                        {/* Daily Progress Row */}
                        <tr className="bg-cream-50/30">
                            <td className="sticky left-0 z-10 bg-cream-50/30 border-r border-cream-100 py-2 px-3 font-black text-sage-400 uppercase tracking-tighter">
                                Target %
                            </td>
                            {days.map((day, idx) => {
                                const ds = dateStr(day);
                                const dayCompleted = habits.filter(h => h.completions[ds]).length;
                                const rate = habits.length > 0 ? Math.round((dayCompleted / habits.length) * 100) : 0;

                                return (
                                    <td key={idx} className="border-l border-cream-100 py-2 text-[9px] font-black text-forest-700 text-center">
                                        {rate}%
                                    </td>
                                );
                            })}
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}
