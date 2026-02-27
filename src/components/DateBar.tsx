"use client";

import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Leaf } from "lucide-react";
import { useState } from "react";
import { HabitCard } from "./HabitCard";
import { AnimatePresence, motion } from "framer-motion";
import { useHabits } from "@/lib/habits";
import { AddHabitModal } from "./AddHabitModal";

export function DateBar() {
    const { selectedDate, setSelectedDate, habits } = useHabits();
    const [viewDate, setViewDate] = useState(new Date(selectedDate));

    const completedCount = habits.filter((h) => h.completions[selectedDate]).length;

    const getDaysInMonth = (date: Date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        const days = [];
        for (let i = 0; i < firstDay; i++) days.push(null);
        for (let i = 1; i <= daysInMonth; i++) days.push(new Date(year, month, i));
        return days;
    };

    const days = getDaysInMonth(viewDate);
    const weekdays = ["S", "M", "T", "W", "T", "F", "S"];

    const changeMonth = (offset: number) => {
        const next = new Date(viewDate);
        next.setMonth(next.getMonth() + offset);
        setViewDate(next);
    };

    const isCurrentDate = (date: Date | null) => {
        if (!date) return false;
        const [y, m, d] = selectedDate.split("-").map(Number);
        const selDate = new Date(y, m - 1, d);
        return date.getFullYear() === selDate.getFullYear() &&
            date.getMonth() === selDate.getMonth() &&
            date.getDate() === selDate.getDate();
    };

    const isToday = (date: Date | null) => {
        if (!date) return false;
        const now = new Date();
        return date.getFullYear() === now.getFullYear() &&
            date.getMonth() === now.getMonth() &&
            date.getDate() === now.getDate();
    };

    return (
        <aside className="w-60 md:w-64 border-r border-cream-200 bg-white/50 backdrop-blur-md h-screen hidden lg:flex flex-col p-4 overflow-y-auto custom-scrollbar sticky top-0">
            {/* Header / Month Year */}
            <div className="flex items-center justify-between mb-2 pt-2 px-1">
                <div className="flex flex-col">
                    <span className="text-[9px] font-black text-sage-400 uppercase tracking-widest leading-tight">
                        {viewDate.getFullYear()}
                    </span>
                    <span className="text-base font-black text-forest-900 leading-tight">
                        {viewDate.toLocaleDateString("en-US", { month: "long" })}
                    </span>
                </div>
                <div className="flex gap-0.5">
                    <button onClick={() => changeMonth(-1)} className="p-1 hover:bg-sage-100 rounded-lg text-sage-600 transition-colors">
                        <ChevronLeft size={14} />
                    </button>
                    <button onClick={() => changeMonth(1)} className="p-1 hover:bg-sage-100 rounded-lg text-sage-600 transition-colors">
                        <ChevronRight size={14} />
                    </button>
                </div>
            </div>

            {/* Calendar Grid */}
            <div className="px-1">
                <div className="grid grid-cols-7 gap-0.5 mb-6">
                    {weekdays.map((wd, i) => (
                        <div key={i} className="text-[9px] font-bold text-sage-300 text-center py-1.5">
                            {wd}
                        </div>
                    ))}
                    {days.map((day, i) => {
                        const active = isCurrentDate(day);
                        const today = isToday(day);

                        return (
                            <div key={i} className="aspect-square flex items-center justify-center">
                                {day ? (
                                    <button
                                        onClick={() => setSelectedDate(day.toISOString().split("T")[0])}
                                        className={`
                                            w-full h-full text-[10px] font-bold rounded-md transition-all flex items-center justify-center relative
                                            ${active
                                                ? "bg-forest-800 text-white shadow-sm z-10"
                                                : today
                                                    ? "text-forest-700 bg-sage-50 border border-sage-200"
                                                    : "hover:bg-sage-50 text-sage-600"
                                            }
                                        `}
                                    >
                                        {day.getDate()}
                                        {today && !active && (
                                            <div className="absolute bottom-1 w-0.5 h-0.5 rounded-full bg-forest-500" />
                                        )}
                                    </button>
                                ) : (
                                    <div className="w-full h-full" />
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="px-1 mb-6">
                <AddHabitModal />
            </div>

            {/* Removed Habits list from sidebar as requested */}
            <div className="flex-1" />

            <div className="mt-4 pb-2">
                <button
                    onClick={() => {
                        const now = new Date();
                        setViewDate(now);
                        setSelectedDate(now.toISOString().split("T")[0]);
                    }}
                    className="w-full py-2 rounded-xl bg-white border border-cream-200 text-forest-700 text-[10px] font-bold hover:shadow-md transition-all flex items-center justify-center gap-2 group shadow-sm"
                >
                    <CalendarIcon size={12} className="group-hover:scale-110 transition-transform" />
                    Today
                </button>
            </div>
        </aside>
    );
}
