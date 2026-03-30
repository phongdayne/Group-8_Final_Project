import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    genre: {
      type: String,
      required: true
    },
    releaseYear: {
      type: Number,
      required: true
    },
    image: {
      type: String
    },
    price: {
      type: Number,
      default: 0,
      min: 0
    },
    minimumAge: {
      type: Number,
      default: 0,
      min: 0
    },

    type: {
      type: String,
      enum: ["single", "series"],
      default: "single"
    },

    isNew: {
      type: Boolean,
      default: false
    },

    isFeatured: {
      type: Boolean,
      default: false
    },

    hotCategory: {
      type: String,
      enum: ["none", "day", "week", "month", "year"],
      default: "none"
    },

    views: {
      type: Number,
      default: 0
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Movie", movieSchema);