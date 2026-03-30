import api from "../api/axios";

export const getProfile = () => api.get("/users/me");
export const topUpBalance = (data) => api.post("/users/topup", data);

export const unlockMovie = (id) => api.post(`/users/watch/${id}`);
export const getMovieAccess = (id) => api.get(`/users/watch/${id}/access`);