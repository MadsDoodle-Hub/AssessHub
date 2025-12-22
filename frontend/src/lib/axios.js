import axios from "axios"

const rawBaseUrl = import.meta.env.VITE_API_URL;

if (!rawBaseUrl && import.meta.env.PROD) {
    throw new Error("Missing VITE_API_URL. Set it to your backend origin (example: https://your-backend.com)");
}

const normalizedBaseUrl = (() => {
    if (!rawBaseUrl) return undefined;

    const trimmed = rawBaseUrl.endsWith("/") ? rawBaseUrl.slice(0, -1) : rawBaseUrl;
    return trimmed.endsWith("/api") ? trimmed : `${trimmed}/api`;
})();

const axiosInstance = axios.create({
    baseURL: normalizedBaseUrl,
    withCredentials:true //browser will send the cookis tot the server automatically on every single request
})

axiosInstance.interceptors.request.use(async (config) => {
    try {
        const token = await window?.Clerk?.session?.getToken?.();
        if (token) {
            config.headers = config.headers || {};
            config.headers.Authorization = `Bearer ${token}`;
        }
    } catch {
        // ignore token retrieval errors; request may still succeed for public routes
    }

    return config;
});

export default axiosInstance;