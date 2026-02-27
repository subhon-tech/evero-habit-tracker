"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Flame, MoreHorizontal, Pencil, Trash2, X } from "lucide-react";
import { Habit, useHabits } from "@/lib/habits";

interface HabitCardProps {
    habit: Habit;
    date: string;
    compact?: boolean;
}

const habitColors: Record<string, { bg: string; border: string; check: string }> = {
    green: { bg: "bg-forest-50", border: "border-forest-200", check: "bg-forest-600" },
    sage: { bg: "bg-sage-50", border: "border-sage-200", check: "bg-sage-600" },
    blue: { bg: "bg-blue-50", border: "border-blue-200", check: "bg-blue-600" },
    amber: { bg: "bg-amber-50", border: "border-amber-200", check: "bg-amber-600" },
    rose: { bg: "bg-rose-50", border: "border-rose-200", check: "bg-rose-600" },
    purple: { bg: "bg-purple-50", border: "border-purple-200", check: "bg-purple-600" },
};

const habitIcons: Record<string, string> = {
    "🏃": "🏃", "💪": "💪", "🧘": "🧘", "🚴": "🚴", "🏋️": "🏋️", "🤸": "🤸", "⚽": "⚽", "🏊": "🏊",
    "💧": "💧", "😴": "😴", "🍎": "🍎", "🥗": "🥗", "💊": "💊", "🧠": "🧠", "❤️": "❤️", "🌿": "🌿",
    "📚": "📚", "✍️": "✍️", "🎨": "🎨", "🎵": "🎵", "🎸": "🎸", "📝": "📝", "💻": "💻", "🔬": "🔬",
    "⏰": "⏰", "🧹": "🧹", "🐕": "🐕", "💰": "💰", "📱": "📱", "🙏": "🙏", "☀️": "☀️", "🌙": "🌙",
};

export function HabitCard({ habit, date, compact }: HabitCardProps) {
    const { toggleHabit, deleteHabit, editHabit } = useHabits();
    const [showMenu, setShowMenu] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editName, setEditName] = useState(habit.name);
    const [editDesc, setEditDesc] = useState(habit.description);

    const isCompleted = !!habit.completions[date];
    const colors = habitColors[habit.color] || habitColors.green;

    const handleToggle = () => {
        toggleHabit(habit.id, date);
    };

    const handleSaveEdit = () => {
        editHabit(habit.id, { name: editName, description: editDesc });
        setIsEditing(false);
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className={`
        relative group rounded-2xl border transition-all duration-200
        ${isCompleted ? `${colors.bg} ${colors.border}` : "bg-white border-cream-300 hover:border-sage-300"}
        ${isCompleted ? "shadow-sm" : "shadow-sm hover:shadow-md"}
        ${compact ? "p-2.5 gap-2" : "p-4"}
      `}
            id={`habit-card-${habit.id}`}
        >
            <div className={`flex items-start ${compact ? "gap-2" : "gap-3"}`}>
                {/* Checkbox / Icon Button */}
                <button
                    onClick={handleToggle}
                    className={`
          flex-shrink-0 rounded-xl flex items-center justify-center transition-all duration-500
          ${isCompleted
                            ? "bg-forest-700 text-white rotate-[360deg] shadow-lg shadow-forest-200"
                            : "bg-cream-100 text-forest-800 hover:bg-sage-200"
                        }
          ${compact ? "w-9 h-9" : "w-11 h-11"}
        `}
                    id={`toggle-habit-${habit.id}`}
                >
                    {isCompleted ? <Check size={compact ? 18 : 22} strokeWidth={3} /> : <span className={compact ? "text-lg" : "text-2xl"}>{habitIcons[habit.icon] || habit.icon}</span>}
                </button>

                <div className="flex-1 min-w-0">
                    {isEditing ? (
                        <div className="space-y-2">
                            <input
                                value={editName}
                                onChange={(e) => setEditName(e.target.value)}
                                className="w-full px-2 py-1 rounded-lg border border-sage-200 text-sm focus:outline-none focus:border-forest-500"
                                autoFocus
                            />
                            {!compact && (
                                <input
                                    value={editDesc}
                                    onChange={(e) => setEditDesc(e.target.value)}
                                    className="w-full px-2 py-1 rounded-lg border border-sage-200 text-sm focus:outline-none focus:border-forest-500"
                                    placeholder="Description"
                                />
                            )}
                            <div className="flex gap-2">
                                <button
                                    onClick={handleSaveEdit}
                                    className="px-2 py-1 text-[10px] bg-forest-600 text-white rounded-lg hover:bg-forest-700"
                                >
                                    Save
                                </button>
                                <button
                                    onClick={() => setIsEditing(false)}
                                    className="px-2 py-1 text-[10px] bg-cream-200 text-forest-800 rounded-lg hover:bg-cream-300"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="flex items-center gap-1.5 min-w-0">
                                <h3
                                    className={`font-bold truncate ${isCompleted ? "text-forest-700/50 line-through decoration-forest-400" : "text-forest-900"} 
                                    ${compact ? "text-[11px]" : "text-sm"}`}
                                >
                                    {habit.name}
                                </h3>
                                {habit.streak > 0 && (
                                    <div className="flex items-center gap-0.5 px-1 py-0.5 rounded-full bg-amber-50 border border-amber-200 shrink-0">
                                        <Flame size={compact ? 8 : 10} className="text-amber-500" />
                                        <span className={`font-black text-amber-700 ${compact ? "text-[8px]" : "text-[10px]"}`}>{habit.streak}</span>
                                    </div>
                                )}
                            </div>
                            {!compact && habit.description && (
                                <p className="text-xs text-sage-500 mt-0.5 truncate">{habit.description}</p>
                            )}
                        </>
                    )}
                </div>

                {!compact && !isEditing && (
                    <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="relative">
                            <button
                                onClick={() => setShowMenu(!showMenu)}
                                className="p-1 rounded-lg text-sage-400 hover:text-forest-700 hover:bg-cream-200 transition-colors"
                            >
                                <MoreHorizontal size={16} />
                            </button>

                            <AnimatePresence>
                                {showMenu && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9, y: -5 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className="absolute right-0 top-8 w-32 bg-white rounded-xl shadow-lg border border-cream-200 py-1 z-20"
                                    >
                                        <button
                                            onClick={() => {
                                                setIsEditing(true);
                                                setShowMenu(false);
                                            }}
                                            className="flex items-center gap-2 w-full px-3 py-1.5 text-xs text-forest-700 hover:bg-cream-100"
                                        >
                                            <Pencil size={12} /> Edit
                                        </button>
                                        <button
                                            onClick={() => {
                                                deleteHabit(habit.id);
                                                setShowMenu(false);
                                            }}
                                            className="flex items-center gap-2 w-full px-3 py-1.5 text-xs text-red-600 hover:bg-red-50"
                                        >
                                            <Trash2 size={12} /> Delete
                                        </button>
                                        <button
                                            onClick={() => setShowMenu(false)}
                                            className="flex items-center gap-2 w-full px-3 py-1.5 text-xs text-sage-500 hover:bg-cream-100"
                                        >
                                            <X size={12} /> Close
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                )}
            </div>
        </motion.div>
    );
}
