import api, { setAccessToken } from "./axios";
import { getAccessToken } from "./axios";

api.interceptors.request.use((config) => {
    
    const accessToken = getAccessToken();
    console.log('request interceptor called access token', accessToken)
    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
}, (error) => {
    return Promise.reject(error);
});

api.interceptors.response.use(
    (response) => response, 
    
    async (error) => {

        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry && originalRequest.url !== "/auth/refresh") {

            originalRequest._retry = true;

            try {
                const refreshTokenResponse = await api.post("/auth/refresh");

                const accessToken = refreshTokenResponse.data.token;

                setAccessToken(accessToken);

                originalRequest.headers.Authorization = {
                    ...originalRequest.headers,
                    Authorization: `Bearer ${accessToken}`
                }

                return api(originalRequest)
            }catch{
                setAccessToken(null);

                // Redirect to login page
                window.location.href = "/login";
            }
        }

        return Promise.reject(error);
    }
);