import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    title: String,
    img: String,
    content: {
      title: String,
      desc: String,
      points: [String],
    },
  },
  { timestamps: true }
);

export default mongoose.model("Blog", blogSchema);