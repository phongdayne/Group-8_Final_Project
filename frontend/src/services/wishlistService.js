import api from "../api/axios";

export const getMyWishlist = () => api.get("/wishlist");
export const addToWishlist = (id) => api.post(`/wishlist/${id}`);
export const removeFromWishlist = (id) => api.delete(`/wishlist/${id}`);
export const checkWishlist = (id) => api.get(`/wishlist/${id}/check`);