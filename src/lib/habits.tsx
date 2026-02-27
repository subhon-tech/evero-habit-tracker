"use client";

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";

// Types
export interface Habit {
    id: string;
    name: string;
    description: string;
    color: string;
    icon: string;
    createdAt: string;
    completions: Record<string, boolean>; // date string -> completed
    streak: number;
}

interface HabitContextValue {
    habits: Habit[];
    addHabit: (habit: Omit<Habit, "id" | "createdAt" | "completions" | "streak">) => void;
    deleteHabit: (id: string) => void;
    editHabit: (id: string, updates: Partial<Habit>) => void;
    toggleHabit: (id: string, date: string) => void;
    getCompletionRate: (date: string) => number;
    getGrowthLevel: () => number;
    getTotalStreaks: () => number;
    getWeeklyData: () => { day: string; completed: number; total: number }[];
    getMonthlyData: () => { week: string; completed: number; total: number }[];
    selectedDate: string;
    setSelectedDate: (date: string) => void;
}

const HabitContext = createContext<HabitContextValue | null>(null);

function generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}

function getDateString(date: Date = new Date()): string {
    return date.toISOString().split("T")[0];
}

function calculateStreak(completions: Record<string, boolean>): number {
    let streak = 0;
    const today = new Date();
    const current = new Date(today);

    // Check if today is completed, if not start from yesterday
    const todayStr = getDateString(today);
    if (!completions[todayStr]) {
        current.setDate(current.getDate() - 1);
    }

    while (true) {
        const dateStr = getDateString(current);
        if (completions[dateStr]) {
            streak++;
            current.setDate(current.getDate() - 1);
        } else {
            break;
        }
    }

    return streak;
}

const STORAGE_KEY = "evero-habits";

function loadHabits(): Habit[] {
    if (typeof window === "undefined") return [];
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        if (data) return JSON.parse(data);
    } catch (e) {
        console.error("Failed to load habits:", e);
    }
    return [];
}

function saveHabits(habits: Habit[]) {
    if (typeof window === "undefined") return;
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
    } catch (e) {
        console.error("Failed to save habits:", e);
    }
}

export function HabitProvider({ children }: { children: ReactNode }) {
    const [habits, setHabits] = useState<Habit[]>([]);
    const [loaded, setLoaded] = useState(false);
    const [selectedDate, setSelectedDate] = useState(getDateString());

    useEffect(() => {
        setHabits(loadHabits());
        setLoaded(true);
    }, []);

    useEffect(() => {
        if (loaded) saveHabits(habits);
    }, [habits, loaded]);

    const addHabit = useCallback(
        (habit: Omit<Habit, "id" | "createdAt" | "completions" | "streak">) => {
            const newHabit: Habit = {
                ...habit,
                id: generateId(),
                createdAt: new Date().toISOString(),
                completions: {},
                streak: 0,
            };
            setHabits((prev) => [...prev, newHabit]);
        },
        []
    );

    const deleteHabit = useCallback((id: string) => {
        setHabits((prev) => prev.filter((h) => h.id !== id));
    }, []);

    const editHabit = useCallback((id: string, updates: Partial<Habit>) => {
        setHabits((prev) =>
            prev.map((h) => (h.id === id ? { ...h, ...updates } : h))
        );
    }, []);

    const toggleHabit = useCallback((id: string, date: string) => {
        setHabits((prev) =>
            prev.map((h) => {
                if (h.id !== id) return h;
                const completions = { ...h.completions };
                completions[date] = !completions[date];
                if (!completions[date]) delete completions[date];
                return {
                    ...h,
                    completions,
                    streak: calculateStreak(completions),
                };
            })
        );
    }, []);

    const getCompletionRate = useCallback(
        (date: string) => {
            if (habits.length === 0) return 0;
            const completed = habits.filter((h) => h.completions[date]).length;
            return Math.round((completed / habits.length) * 100);
        },
        [habits]
    );

    const getGrowthLevel = useCallback(() => {
        if (habits.length === 0) return 0;
        const today = getDateString();
        const completedToday = habits.filter((h) => h.completions[today]).length;
        const todayRate = completedToday / habits.length;

        // Average streak contribution
        const avgStreak = habits.reduce((sum, h) => sum + h.streak, 0) / habits.length;
        const streakBonus = Math.min(avgStreak / 7, 1); // Max bonus at 7-day streak

        // Growth = 50% today's completion + 50% streak bonus
        return Math.round((todayRate * 50 + streakBonus * 50));
    }, [habits]);

    const getTotalStreaks = useCallback(() => {
        return habits.reduce((sum, h) => sum + h.streak, 0);
    }, [habits]);

    const getWeeklyData = useCallback(() => {
        const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
        const data = [];
        const today = new Date();

        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = getDateString(date);
            const completed = habits.filter((h) => h.completions[dateStr]).length;

            data.push({
                day: days[date.getDay()],
                completed,
                total: habits.length,
            });
        }

        return data;
    }, [habits]);

    const getMonthlyData = useCallback(() => {
        const data = [];
        const today = new Date();

        for (let w = 3; w >= 0; w--) {
            let weekCompleted = 0;
            let weekTotal = 0;

            for (let d = 0; d < 7; d++) {
                const date = new Date(today);
                date.setDate(date.getDate() - (w * 7 + d));
                const dateStr = getDateString(date);
                weekCompleted += habits.filter((h) => h.completions[dateStr]).length;
                weekTotal += habits.length;
            }

            data.push({
                week: `Week ${4 - w}`,
                completed: weekCompleted,
                total: weekTotal,
            });
        }

        return data;
    }, [habits]);

    return (
        <HabitContext.Provider
            value={{
                habits,
                addHabit,
                deleteHabit,
                editHabit,
                toggleHabit,
                getCompletionRate,
                getGrowthLevel,
                getTotalStreaks,
                getWeeklyData,
                getMonthlyData,
                selectedDate,
                setSelectedDate,
            }}
        >
            {children}
        </HabitContext.Provider>
    );
}

export function useHabits() {
    const context = useContext(HabitContext);
    if (!context) throw new Error("useHabits must be used within HabitProvider");
    return context;
}
