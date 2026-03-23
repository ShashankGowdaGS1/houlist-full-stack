import express from "express";
import Blog from "../models/Blog.js";
import upload from "../middleware/upload.js";
import cloudinary from "../utils/cloudinary.js";

const router = express.Router();


// ✅ GET ALL BLOGS
router.get("/", async (req, res) => {
  const blogs = await Blog.find().sort({ createdAt: -1 });
  res.json(blogs);
});


// ✅ CREATE BLOG
router.post("/", upload.single("image"), async (req, res) => {
  try {
    let imageUrl = "";

    // ✅ Upload image to Cloudinary
    if (req.file) {
      const uploadImage = () =>
        new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { folder: "houlist" },
            (error, result) => {
              if (error) reject(error);
              else resolve(result);
            }
          );
          stream.end(req.file.buffer);
        });

      const uploaded = await uploadImage();
      imageUrl = uploaded.secure_url;
    }

    const blog = await Blog.create({
      title: req.body.title,
      img: imageUrl,
      content: JSON.parse(req.body.content),
    });

    res.json(blog);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
});


// ✅ DELETE BLOG
router.delete("/:id", async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.json({ message: "Blog deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// ✅ UPDATE BLOG
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    let imageUrl;

    if (req.file) {
      const uploadImage = () =>
        new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { folder: "houlist" },
            (error, result) => {
              if (error) reject(error);
              else resolve(result);
            }
          );
          stream.end(req.file.buffer);
        });

      const uploaded = await uploadImage();
      imageUrl = uploaded.secure_url;
    }

    const updateData = {
      title: req.body.title,
      content: JSON.parse(req.body.content),
    };

    if (imageUrl) {
      updateData.img = imageUrl;
    }

    const updated = await Blog.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
});


export default router;