import mongoose from "mongoose";

const movieAccessSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    movie: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Movie",
      required: true
    },
    expiresAt: {
      type: Date,
      required: true
    },
    lastUnlockedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

movieAccessSchema.index({ user: 1, movie: 1 }, { unique: true });

export default mongoose.model("MovieAccess", movieAccessSchema);