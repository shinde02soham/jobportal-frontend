import axios from "axios";

const api = axios.create({
    baseURL: "https://job-PORTAL-BACKEND-PRODUCTION-F1E3B79F.UP.RAILWAY.APP",
});

api.interceptors.request.use((config) => {

    const token = localStorage.getItem("access");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

api.interceptors.response.use(
    (response) => response,

    (error) => {

        if (!error.response) {
            error.userMessage =
                "Server is unavailable. Please try again later.";
        }

        else if (error.response.status === 401) {

            localStorage.clear();

            window.location.href = "/login";

            error.userMessage = "Please login again.";
        }

        else if (error.response.status === 400) {
            error.userMessage =
                "Please check the entered information.";
        }

        else if (error.response.status === 403) {
            error.userMessage =
                "You do not have permission.";
        }

        else if (error.response.status === 404) {
            error.userMessage =
                "Data not found.";
        }

        else if (error.response.status === 500) {
            error.userMessage =
                "Server error. Please try again.";
        }

        return Promise.reject(error);
    }
);

export default api;