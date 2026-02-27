"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
    LayoutDashboard,
    BarChart3,
    Settings,
    LogOut,
    Menu,
    X,
    TreePine,
} from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useHabits } from "@/lib/habits";

const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/analytics", label: "Analytics", icon: BarChart3 },
    { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
    const pathname = usePathname();
    const { user, signOut } = useAuth();
    const { getGrowthLevel } = useHabits();
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const growthLevel = getGrowthLevel();

    return (
        <>
            {/* Mobile hamburger button */}
            <button
                onClick={() => setIsMobileOpen(true)}
                className="fixed top-4 left-4 z-50 md:hidden p-2 rounded-xl bg-forest-800 text-white shadow-lg"
                id="mobile-menu-toggle"
                aria-label="Open menu"
            >
                <Menu size={22} />
            </button>

            {/* Mobile overlay */}
            <AnimatePresence>
                {isMobileOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/30 z-40 md:hidden"
                        onClick={() => setIsMobileOpen(false)}
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <aside
                className={`
          fixed md:sticky top-0 left-0 z-50 md:z-auto
          h-screen w-72 flex flex-col
          bg-forest-800 text-white
          transform transition-transform duration-300 ease-in-out
          ${isMobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
          shadow-2xl md:shadow-none
        `}
            >
                {/* Close button (mobile) */}
                <button
                    onClick={() => setIsMobileOpen(false)}
                    className="absolute top-4 right-4 md:hidden p-1 rounded-lg hover:bg-white/10 transition-colors"
                    aria-label="Close menu"
                >
                    <X size={20} />
                </button>

                {/* Logo */}
                <div className="px-6 pt-6 pb-2">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-sage-400/30 flex items-center justify-center">
                            <TreePine size={20} className="text-sage-300" />
                        </div>
                        <div>
                            <h1 className="text-lg font-bold tracking-tight">Evero</h1>
                            <p className="text-xs text-sage-400 -mt-0.5">Habit Tracker</p>
                        </div>
                    </div>
                </div>

                {/* User Profile */}
                {user && (
                    <div className="mx-4 mt-4 p-3 rounded-2xl bg-white/5 border border-white/10">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sage-400 to-forest-500 flex items-center justify-center text-sm font-semibold">
                                {user.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium truncate">{user.name}</p>
                                <p className="text-xs text-sage-400 truncate">{user.email}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Sidebar Navigation Items... */}
                <nav className="flex-1 px-4 mt-6 space-y-1">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsMobileOpen(false)}
                                className={`
                  flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium
                  transition-all duration-200
                  ${isActive
                                        ? "bg-white/15 text-white shadow-sm"
                                        : "text-sage-300 hover:bg-white/8 hover:text-white"
                                    }
                `}
                                id={`nav-${item.label.toLowerCase()}`}
                            >
                                <Icon size={19} strokeWidth={isActive ? 2.2 : 1.8} />
                                {item.label}
                                {isActive && (
                                    <motion.div
                                        layoutId="activeNavIndicator"
                                        className="ml-auto w-1.5 h-1.5 rounded-full bg-sage-300"
                                    />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Growth Tree section removed from here */}

                {/* Sign out */}
                <div className="px-4 pb-6 pt-2">
                    <button
                        onClick={signOut}
                        className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm text-sage-400 hover:bg-white/8 hover:text-white transition-all duration-200"
                        id="sign-out-button"
                    >
                        <LogOut size={18} />
                        Sign Out
                    </button>
                </div>
            </aside>
        </>
    );
}
