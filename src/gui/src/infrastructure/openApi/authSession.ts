import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from "axios";

type RetriableRequest = InternalAxiosRequestConfig & { _authRetried?: boolean };

const refreshes = new Map<string, Promise<void>>();

export function refreshSession(baseURL: string): Promise<void> {
    let refresh = refreshes.get(baseURL);
    if (!refresh) {
        refresh = axios.post("/auth/refresh", undefined, { baseURL, withCredentials: true })
            .then(() => undefined)
            .finally(() => { refreshes.delete(baseURL); });
        refreshes.set(baseURL, refresh);
    }
    return refresh;
}

export function configureSession(instance: AxiosInstance, baseURL: string): void {
    instance.interceptors.response.use(undefined, async (error: unknown) => {
        if (!axios.isAxiosError(error) || error.response?.status !== 401 || !error.config) {
            throw error;
        }

        const request: RetriableRequest = error.config;
        if (request._authRetried || request.url?.includes("/auth/")) {
            throw error;
        }
        request._authRetried = true;

        try {
            await refreshSession(baseURL);
        } catch (refreshError) {
            if (axios.isAxiosError(refreshError) && refreshError.response?.status === 401) {
                window.location.assign("/login");
            }
            throw refreshError;
        }
        return instance(request);
    });
}
