import { createContext } from "react";

export interface AuthContextValue {
    status: "checking" | "authenticated" | "unauthenticated" | "error";
    login: () => void;
    logout: () => Promise<void>;
    retrySession: () => void;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);