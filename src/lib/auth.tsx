"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
}

interface AuthContextValue {
    user: User | null;
    isLoading: boolean;
    signIn: (email: string, password: string) => Promise<{ error?: string }>;
    signUp: (name: string, email: string, password: string) => Promise<{ error?: string }>;
    signOut: () => void;
    resetPassword: (email: string) => Promise<{ error?: string }>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const AUTH_KEY = "evero-auth";

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        try {
            const stored = localStorage.getItem(AUTH_KEY);
            if (stored) setUser(JSON.parse(stored));
        } catch (e) {
            console.error("Failed to load auth:", e);
        }
        setIsLoading(false);
    }, []);

    const signIn = async (email: string, _password: string) => {
        // Local-first: accept any credentials
        const u: User = {
            id: "local-user",
            name: email.split("@")[0],
            email,
        };
        setUser(u);
        localStorage.setItem(AUTH_KEY, JSON.stringify(u));
        return {};
    };

    const signUp = async (name: string, email: string, _password: string) => {
        const u: User = {
            id: "local-user-" + Date.now(),
            name,
            email,
        };
        setUser(u);
        localStorage.setItem(AUTH_KEY, JSON.stringify(u));
        return {};
    };

    const signOut = () => {
        setUser(null);
        localStorage.removeItem(AUTH_KEY);
    };

    const resetPassword = async (_email: string) => {
        return {};
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, signIn, signUp, signOut, resetPassword }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within AuthProvider");
    return context;
}
