"use client";

import { ReactNode } from "react";
import { AuthProvider } from "@/lib/auth";
import { HabitProvider } from "@/lib/habits";
import { Sidebar } from "@/components/Sidebar";
import { DateBar } from "@/components/DateBar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
    return (
        <AuthProvider>
            <HabitProvider>
                <div className="flex min-h-screen bg-cream-100">
                    <Sidebar />
                    <DateBar />
                    <main className="flex-1 min-w-0 overflow-auto">{children}</main>
                </div>
            </HabitProvider>
        </AuthProvider>
    );
}
