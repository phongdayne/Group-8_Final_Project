import Movie from "../models/Movie.js";

export const getAllMovies = async (queryParams = {}) => {
  const {
    search,
    genre,
    type,
    isNew,
    hot,
    page = 1,
    limit = 8
  } = queryParams;

  const filter = {};

  if (search) {
    filter.title = { $regex: search, $options: "i" };
  }

  if (genre && genre !== "All") {
    filter.genre = genre;
  }

  if (type && type !== "all") {
    filter.type = type;
  }

  if (isNew === "true") {
    filter.isNew = true;
  }

  if (hot && ["day", "week", "month", "year"].includes(hot)) {
    filter.hotCategory = hot;
  }

  const currentPage = Math.max(Number(page) || 1, 1);
  const perPage = Math.max(Number(limit) || 8, 1);
  const skip = (currentPage - 1) * perPage;

  const totalMovies = await Movie.countDocuments(filter);

  const movies = await Movie.find(filter)
    .populate("createdBy", "name email")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(perPage);

  return {
    movies,
    pagination: {
      page: currentPage,
      limit: perPage,
      totalMovies,
      totalPages: Math.max(Math.ceil(totalMovies / perPage), 1),
      hasPrevPage: currentPage > 1,
      hasNextPage: currentPage < Math.max(Math.ceil(totalMovies / perPage), 1)
    }
  };
};

export const getMovieByIdService = async (id) => {
  return await Movie.findById(id).populate("createdBy", "name email");
};

export const createMovieService = async (data, userId) => {
  return await Movie.create({
    ...data,
    createdBy: userId
  });
};

export const updateMovieService = async (id, data) => {
  return await Movie.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true
  });
};

export const deleteMovieService = async (id) => {
  return await Movie.findByIdAndDelete(id);
};