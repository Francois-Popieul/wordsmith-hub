import axios from "axios";
import { useState, useCallback, useEffect, useRef, type ReactNode } from "react";
import { AuthContext } from "./AuthContext";
import { refreshSession } from "../../infrastructure/openApi/authSession";

interface AuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
    const [status, setStatus] = useState<"checking" | "authenticated" | "unauthenticated" | "error">("checking");
    const [attempt, setAttempt] = useState(0);
    const generation = useRef(0);

    useEffect(() => {
        let active = true;
        const currentGeneration = generation.current;
        refreshSession(import.meta.env.VITE_API_BASE_URL).then(() => {
            if (active && currentGeneration === generation.current) setStatus("authenticated");
        }).catch((error: unknown) => {
            if (!active || currentGeneration !== generation.current) return;
            if (axios.isAxiosError(error) && error.response?.status === 401) {
                setStatus("unauthenticated");
            } else {
                console.error("Session restoration failed:", error);
                setStatus("error");
            }
        });
        return () => { active = false; };
    }, [attempt]);

    const login = useCallback(() => {
        generation.current++;
        setStatus("authenticated");
    }, []);

    const logout = useCallback(async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/auth/logout`, {
                method: "POST",
                credentials: "include"
            });
            if (!response.ok) throw new Error(`Logout failed with status ${response.status}`);
            generation.current++;
            setStatus("unauthenticated");
        } catch (error) {
            console.error("Logout failed:", error);
            throw error;
        }
    }, []);

    const retrySession = useCallback(() => {
        setStatus("checking");
        setAttempt(value => value + 1);
    }, []);

    return (
        <AuthContext.Provider value={{ status, login, logout, retrySession }}>{children}</AuthContext.Provider>
    );
}