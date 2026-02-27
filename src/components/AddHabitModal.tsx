"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";
import { useHabits } from "@/lib/habits";

const colorOptions = [
    { value: "green", label: "Forest", class: "bg-forest-500" },
    { value: "sage", label: "Sage", class: "bg-sage-500" },
    { value: "blue", label: "Sky", class: "bg-blue-500" },
    { value: "amber", label: "Amber", class: "bg-amber-500" },
    { value: "rose", label: "Rose", class: "bg-rose-500" },
    { value: "purple", label: "Lavender", class: "bg-purple-500" },
];

const iconOptions = [
    // Fitness & Health
    "🏃", "💪", "🧘", "🚴", "🏋️", "🤸", "⚽", "🏊",
    // Wellness & Self-care
    "💧", "😴", "🍎", "🥗", "💊", "🧠", "❤️", "🌿",
    // Learning & Creativity
    "📚", "✍️", "🎨", "🎵", "🎸", "📝", "💻", "🔬",
    // Productivity & Lifestyle
    "⏰", "🧹", "🐕", "💰", "📱", "🙏", "☀️", "🌙",
];

export function AddHabitModal() {
    const { addHabit } = useHabits();
    const [isOpen, setIsOpen] = useState(false);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [color, setColor] = useState("green");
    const [icon, setIcon] = useState("✨");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;

        addHabit({ name: name.trim(), description: description.trim(), color, icon });
        setName("");
        setDescription("");
        setColor("green");
        setIcon("✨");
        setIsOpen(false);
    };

    return (
        <>
            {/* Trigger Button */}
            <motion.button
                onClick={() => setIsOpen(true)}
                className="w-full flex items-center justify-center gap-2 px-5 py-2.5 bg-forest-700 text-white rounded-xl text-sm font-bold
          hover:bg-forest-800 active:bg-forest-900 transition-colors shadow-md hover:shadow-lg"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                id="add-habit-button"
            >
                <Plus size={16} />
                New Habit
            </motion.button>

            {/* Modal */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
                            onClick={() => setIsOpen(false)}
                        />

                        {/* Dialog */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.92, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.92, y: 20 }}
                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                            className="fixed inset-0 z-50 flex items-center justify-center p-4"
                        >
                            <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
                                {/* Header */}
                                <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-forest-800 to-forest-700">
                                    <h2 className="text-lg font-bold text-white">Create New Habit</h2>
                                    <button
                                        onClick={() => setIsOpen(false)}
                                        className="p-1.5 rounded-lg hover:bg-white/15 text-white/80 hover:text-white transition-colors"
                                        aria-label="Close modal"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>

                                {/* Form */}
                                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                                    {/* Name */}
                                    <div>
                                        <label className="block text-sm font-medium text-forest-800 mb-1.5">
                                            Habit Name
                                        </label>
                                        <input
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="e.g., Morning run"
                                            className="w-full px-4 py-2.5 rounded-xl border border-cream-300 bg-cream-50
                        text-forest-900 placeholder:text-sage-400
                        focus:outline-none focus:ring-2 focus:ring-forest-500/30 focus:border-forest-500
                        transition-all text-sm"
                                            autoFocus
                                            required
                                            id="habit-name-input"
                                        />
                                    </div>

                                    {/* Description */}
                                    <div>
                                        <label className="block text-sm font-medium text-forest-800 mb-1.5">
                                            Description <span className="text-sage-400 font-normal">(optional)</span>
                                        </label>
                                        <input
                                            type="text"
                                            value={description}
                                            onChange={(e) => setDescription(e.target.value)}
                                            placeholder="e.g., Run 3km before breakfast"
                                            className="w-full px-4 py-2.5 rounded-xl border border-cream-300 bg-cream-50
                        text-forest-900 placeholder:text-sage-400
                        focus:outline-none focus:ring-2 focus:ring-forest-500/30 focus:border-forest-500
                        transition-all text-sm"
                                            id="habit-description-input"
                                        />
                                    </div>

                                    {/* Icon Picker */}
                                    <div>
                                        <label className="block text-sm font-medium text-forest-800 mb-2">Icon</label>
                                        <div className="flex gap-2 flex-wrap">
                                            {iconOptions.map((ic) => (
                                                <button
                                                    key={ic}
                                                    type="button"
                                                    onClick={() => setIcon(ic)}
                                                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg
                            transition-all border-2
                            ${icon === ic ? "border-forest-500 bg-forest-50 scale-110" : "border-cream-200 bg-cream-50 hover:border-sage-300"}
                          `}
                                                >
                                                    {ic}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Color Picker */}
                                    <div>
                                        <label className="block text-sm font-medium text-forest-800 mb-2">Color</label>
                                        <div className="flex gap-2 flex-wrap">
                                            {colorOptions.map((c) => (
                                                <button
                                                    key={c.value}
                                                    type="button"
                                                    onClick={() => setColor(c.value)}
                                                    className={`w-8 h-8 rounded-full ${c.class} transition-all
                            ${color === c.value ? "ring-2 ring-offset-2 ring-forest-500 scale-110" : "hover:scale-105 opacity-70 hover:opacity-100"}
                          `}
                                                    aria-label={c.label}
                                                />
                                            ))}
                                        </div>
                                    </div>

                                    {/* Submit */}
                                    <div className="flex gap-3 pt-2">
                                        <button
                                            type="submit"
                                            className="flex-1 py-2.5 bg-forest-700 text-white rounded-xl text-sm font-medium
                        hover:bg-forest-800 transition-colors shadow-md"
                                            id="submit-habit-button"
                                        >
                                            Create Habit
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setIsOpen(false)}
                                            className="px-5 py-2.5 bg-cream-200 text-forest-700 rounded-xl text-sm font-medium
                        hover:bg-cream-300 transition-colors"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
