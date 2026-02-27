"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Bell, Trash2, Shield, TreePine } from "lucide-react";
import { useAuth } from "@/lib/auth";

export default function SettingsPage() {
    const { user } = useAuth();
    const [name, setName] = useState(user?.name || "");
    const [email, setEmail] = useState(user?.email || "");
    const [notifications, setNotifications] = useState(true);
    const [saved, setSaved] = useState(false);

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    const handleReset = () => {
        if (confirm("Are you sure you want to delete all habit data? This cannot be undone.")) {
            localStorage.removeItem("evero-habits");
            window.location.reload();
        }
    };

    return (
        <div className="p-4 md:p-8 max-w-2xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h1 className="text-2xl md:text-3xl font-bold text-forest-900 tracking-tight">
                    Settings
                </h1>
                <p className="text-sm text-sage-500 mt-1">
                    Manage your profile and preferences
                </p>
            </motion.div>

            <div className="space-y-6">
                {/* Profile */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white rounded-2xl border border-cream-200 shadow-sm p-6"
                >
                    <div className="flex items-center gap-2 mb-5">
                        <User size={18} className="text-forest-600" />
                        <h2 className="text-lg font-semibold text-forest-800">Profile</h2>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-forest-700 mb-1.5">Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl border border-cream-300 bg-cream-50
                  text-forest-900 focus:outline-none focus:ring-2 focus:ring-forest-500/30
                  focus:border-forest-500 transition-all text-sm"
                                id="settings-name"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-forest-700 mb-1.5">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl border border-cream-300 bg-cream-50
                  text-forest-900 focus:outline-none focus:ring-2 focus:ring-forest-500/30
                  focus:border-forest-500 transition-all text-sm"
                                id="settings-email"
                            />
                        </div>
                        <button
                            onClick={handleSave}
                            className="px-5 py-2.5 bg-forest-700 text-white rounded-xl text-sm font-medium
                hover:bg-forest-800 transition-colors shadow-md"
                            id="settings-save"
                        >
                            {saved ? "✓ Saved!" : "Save Changes"}
                        </button>
                    </div>
                </motion.div>

                {/* Notifications */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white rounded-2xl border border-cream-200 shadow-sm p-6"
                >
                    <div className="flex items-center gap-2 mb-5">
                        <Bell size={18} className="text-forest-600" />
                        <h2 className="text-lg font-semibold text-forest-800">Notifications</h2>
                    </div>

                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-forest-700">Daily Reminders</p>
                            <p className="text-xs text-sage-400 mt-0.5">
                                Get a gentle nudge to complete your habits
                            </p>
                        </div>
                        <button
                            onClick={() => setNotifications(!notifications)}
                            className={`
                relative w-12 h-7 rounded-full transition-colors duration-200
                ${notifications ? "bg-forest-600" : "bg-sage-300"}
              `}
                            id="notification-toggle"
                        >
                            <motion.div
                                animate={{ x: notifications ? 22 : 2 }}
                                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                className="absolute top-1 w-5 h-5 rounded-full bg-white shadow-sm"
                            />
                        </button>
                    </div>
                </motion.div>

                {/* About */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white rounded-2xl border border-cream-200 shadow-sm p-6"
                >
                    <div className="flex items-center gap-2 mb-5">
                        <TreePine size={18} className="text-forest-600" />
                        <h2 className="text-lg font-semibold text-forest-800">About Evero</h2>
                    </div>
                    <p className="text-sm text-sage-500 leading-relaxed">
                        Evero is your personal digital garden for building better habits.
                        Track your daily routines, build streaks, and watch your Evergreen tree
                        flourish as you stay consistent. Version 1.0.0.
                    </p>
                </motion.div>

                {/* Danger Zone */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-white rounded-2xl border border-red-100 shadow-sm p-6"
                >
                    <div className="flex items-center gap-2 mb-5">
                        <Shield size={18} className="text-red-500" />
                        <h2 className="text-lg font-semibold text-red-700">Danger Zone</h2>
                    </div>

                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-forest-700">Reset All Data</p>
                            <p className="text-xs text-sage-400 mt-0.5">
                                Delete all habits and progress permanently
                            </p>
                        </div>
                        <button
                            onClick={handleReset}
                            className="px-4 py-2 bg-red-50 text-red-600 rounded-xl text-sm font-medium
                hover:bg-red-100 border border-red-200 transition-colors"
                            id="reset-data-button"
                        >
                            <Trash2 size={14} className="inline mr-1" />
                            Reset
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
