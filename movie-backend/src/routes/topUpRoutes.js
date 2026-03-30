import express from "express";
import {
  createTopUpRequest,
  getMyTopUpRequests,
  getPendingTopUpRequests,
  approveTopUpRequest,
  rejectTopUpRequest
} from "../controllers/topUpController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";

const router = express.Router();

router.post("/", protect, createTopUpRequest);
router.get("/mine", protect, getMyTopUpRequests);

router.get("/pending", protect, authorize("admin"), getPendingTopUpRequests);
router.patch("/:id/approve", protect, authorize("admin"), approveTopUpRequest);
router.patch("/:id/reject", protect, authorize("admin"), rejectTopUpRequest);

export default router;