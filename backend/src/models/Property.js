import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    price: { type: Number, required: true },
    location: { type: String, required: true },
    beds: Number,
    baths: Number,
    sqft: Number,
    images: [String], // multiple image URLs
  },
  { timestamps: true }
);

export default mongoose.model("Property", propertySchema);