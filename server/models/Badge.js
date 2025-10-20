// models/Badge.js
import mongoose from "mongoose";

const badgeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    type: { type: String, required: true }, // e.g., Energy, Travel, Waste
    icon: { type: String }, // URL or icon name
    points: { type: Number, default: 0 }, // Optional: points awarded
  },
  { timestamps: true }
);

export default mongoose.model("Badge", badgeSchema);
