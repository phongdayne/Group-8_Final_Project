import Wishlist from "../models/Wishlist.js";
import Movie from "../models/Movie.js";

export const addToWishlist = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    const existing = await Wishlist.findOne({
      user: req.user._id,
      movie: req.params.id
    });

    if (existing) {
      return res.status(400).json({ message: "Movie already in collection" });
    }

    const item = await Wishlist.create({
      user: req.user._id,
      movie: req.params.id
    });

    return res.status(201).json({
      message: "Movie added to collection",
      item
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const removeFromWishlist = async (req, res) => {
  try {
    const item = await Wishlist.findOneAndDelete({
      user: req.user._id,
      movie: req.params.id
    });

    if (!item) {
      return res.status(404).json({ message: "Movie not found in collection" });
    }

    return res.json({ message: "Movie removed from collection" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getMyWishlist = async (req, res) => {
  try {
    const items = await Wishlist.find({ user: req.user._id })
      .populate("movie")
      .sort({ createdAt: -1 });

    return res.json(items);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const checkWishlist = async (req, res) => {
  try {
    const item = await Wishlist.findOne({
      user: req.user._id,
      movie: req.params.id
    });

    return res.json({
      inWishlist: !!item
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};