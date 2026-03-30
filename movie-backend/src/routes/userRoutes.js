import express from "express";
import {
  getProfile,
  topUpBalance,
  changeUserRole,
  unlockMovie,
  getMovieAccess
} from "../controllers/userController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";

const router = express.Router();

router.get("/me", protect, getProfile);
router.post("/topup", protect, topUpBalance);
router.patch("/:id/role", protect, authorize("admin"), changeUserRole);

router.post("/watch/:id", protect, unlockMovie);
router.get("/watch/:id/access", protect, getMovieAccess);

export default router;