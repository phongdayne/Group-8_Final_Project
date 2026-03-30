import express from "express";
import {
  addToWishlist,
  removeFromWishlist,
  getMyWishlist,
  checkWishlist
} from "../controllers/wishlistController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getMyWishlist);
router.get("/:id/check", protect, checkWishlist);
router.post("/:id", protect, addToWishlist);
router.delete("/:id", protect, removeFromWishlist);

export default router;