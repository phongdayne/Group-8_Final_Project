import User from "../models/User.js";
import Movie from "../models/Movie.js";
import MovieAccess from "../models/MovieAccess.js";

export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    return res.json(user);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const topUpBalance = async (req, res) => {
  return res.status(403).json({
    message: "Direct balance top-up is disabled. Please create a top-up request instead."
  });
};

export const changeUserRole = async (req, res) => {
  try {
    const { role } = req.body;

    if (!["user", "admin"].includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.json({
      message: "Role updated successfully",
      user
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const unlockMovie = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    if (user.age < (movie.minimumAge || 0)) {
      return res.status(403).json({
        message: `You must be at least ${movie.minimumAge}+ to watch this movie`
      });
    }

    const now = new Date();

    let access = await MovieAccess.findOne({
      user: user._id,
      movie: movie._id
    });

    if (access && new Date(access.expiresAt) > now) {
      return res.json({
        message: "Movie is already unlocked",
        charged: false,
        balance: user.balance,
        accessExpiresAt: access.expiresAt,
        movie
      });
    }

    const price = Number(movie.price || 0);

    if (user.balance < price) {
      return res.status(400).json({
        message: "Insufficient balance"
      });
    }

    user.balance -= price;
    movie.views = (movie.views || 0) + 1;

    await Promise.all([user.save(), movie.save()]);

    const expiresAt = new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000);

    if (access) {
      access.expiresAt = expiresAt;
      access.lastUnlockedAt = now;
      await access.save();
    } else {
      access = await MovieAccess.create({
        user: user._id,
        movie: movie._id,
        expiresAt,
        lastUnlockedAt: now
      });
    }

    return res.json({
      message: "Movie unlocked successfully",
      charged: true,
      balance: user.balance,
      accessExpiresAt: access.expiresAt,
      movie
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getMovieAccess = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    const access = await MovieAccess.findOne({
      user: req.user._id,
      movie: movie._id
    });

    const now = new Date();
    const hasAccess = access && new Date(access.expiresAt) > now;

    return res.json({
      hasAccess: !!hasAccess,
      accessExpiresAt: hasAccess ? access.expiresAt : null,
      movie
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};