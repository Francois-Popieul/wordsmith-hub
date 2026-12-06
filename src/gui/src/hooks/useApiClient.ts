import { useMemo } from "react";
import { createApiClient } from "../infrastructure/openApi/client";
import { useAuth } from "./useAuth/useAuth";

export function useApiClient() {
    const { status } = useAuth();
    const apiClient = useMemo(
        () => createApiClient(import.meta.env.VITE_API_BASE_URL),
        []
    );
    return { isAuthenticated: status === "authenticated", apiClient };
}