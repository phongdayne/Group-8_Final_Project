import api from "../api/axios";

export const getMovies = (params = {}) => {
  const searchParams = new URLSearchParams();

  if (params.search) searchParams.set("search", params.search);
  if (params.genre) searchParams.set("genre", params.genre);
  if (params.type) searchParams.set("type", params.type);
  if (params.isNew) searchParams.set("isNew", params.isNew);
  if (params.hot) searchParams.set("hot", params.hot);
  if (params.page) searchParams.set("page", params.page);
  if (params.limit) searchParams.set("limit", params.limit);

  return api.get(`/movies?${searchParams.toString()}`);
};

export const getMovieById = (id) => api.get(`/movies/${id}`);
export const createMovie = (data) => api.post("/movies", data);
export const updateMovie = (id, data) => api.put(`/movies/${id}`, data);
export const deleteMovie = (id) => api.delete(`/movies/${id}`);