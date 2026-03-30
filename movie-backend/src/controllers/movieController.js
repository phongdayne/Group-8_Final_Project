import {
  getAllMovies,
  getMovieByIdService,
  createMovieService,
  updateMovieService,
  deleteMovieService
} from "../services/movieService.js";

export const getMovies = async (req, res) => {
  try {
    const result = await getAllMovies(req.query);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getMovieById = async (req, res) => {
  try {
    const movie = await getMovieByIdService(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    res.json(movie);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const createMovie = async (req, res) => {
  try {
    const {
      title,
      description,
      genre,
      releaseYear
    } = req.body;

    if (!title || !description || !genre || !releaseYear) {
      return res.status(400).json({ message: "Please provide all movie fields" });
    }

    const movie = await createMovieService(req.body, req.user._id);
    res.status(201).json(movie);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const updateMovie = async (req, res) => {
  try {
    const movie = await updateMovieService(req.params.id, req.body);

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    res.json(movie);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const deleteMovie = async (req, res) => {
  try {
    const movie = await deleteMovieService(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    res.json({ message: "Movie deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};