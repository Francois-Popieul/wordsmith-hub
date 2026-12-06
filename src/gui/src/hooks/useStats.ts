import { useEffect, useState } from "react";
import { useApiClient } from "./useApiClient";
import { useToast } from "./useToast/useToast";
import axios from "axios";

export function useDirectCustomerCount(): number {
    const { isAuthenticated, apiClient } = useApiClient();
    const { addToast } = useToast();
    const [count, setCount] = useState<number>(0);

    useEffect(() => {
        if (!isAuthenticated) return;
        const fetchDirectCustomerCount = async () => {
            try {
                const response = await apiClient.GetAllDirectCustomersEndpoint();
                setCount(response.length);
            } catch (error) {
                if (axios.isAxiosError(error) && error.response) {
                    const data = error.response.data;
                    const message = typeof data === "string" ? data : (data?.message ?? JSON.stringify(data));
                    addToast("error", `Erreur de l’API : ${message}`, "top_right", 3000);
                } else {
                    addToast("error", "Une erreur inattendue s’est produite lors du chargement de la liste des clients directs.", "top_right", 3000);
                }
            }
        };
        fetchDirectCustomerCount();
    }, [apiClient, addToast, isAuthenticated]);

    return count;
}

export function useProjectCount(): number {
    const { isAuthenticated, apiClient } = useApiClient();
    const { addToast } = useToast();
    const [count, setCount] = useState<number>(0);

    useEffect(() => {
        if (!isAuthenticated) return;
        const fetchProjectCount = async () => {
            try {
                const response = await apiClient.GetAllProjectsEndpoint();
                setCount(response.length);
            } catch (error) {
                if (axios.isAxiosError(error) && error.response) {
                    const data = error.response.data;
                    const message = typeof data === "string" ? data : (data?.message ?? JSON.stringify(data));
                    addToast("error", `Erreur de l’API : ${message}`, "top_right", 3000);
                } else {
                    addToast("error", "Une erreur inattendue s’est produite lors du chargement de la liste des projets.", "top_right", 3000);
                }
            }
        };
        fetchProjectCount();
    }, [apiClient, addToast, isAuthenticated]);

    return count;
}
