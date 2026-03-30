import api from "../api/axios";

export const createTopUpRequest = (data) => api.post("/topups", data);
export const getMyTopUpRequests = () => api.get("/topups/mine");
export const getPendingTopUpRequests = () => api.get("/topups/pending");
export const approveTopUpRequest = (id) => api.patch(`/topups/${id}/approve`);
export const rejectTopUpRequest = (id) => api.patch(`/topups/${id}/reject`);