import express from "express";
import upload from "../middleware/upload.js";
import cloudinary from "../utils/cloudinary.js";
import Gallery from "../models/Gallery.js";

const router = express.Router();


// ✅ UPLOAD IMAGE
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { title } = req.body;

    let imageUrl = "";

    if (req.file) {
      imageUrl = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          { folder: "houlist/gallery" },
          (err, result) => {
            if (err) reject(err);
            else resolve(result.secure_url);
          }
        ).end(req.file.buffer);
      });
    }

    const image = await Gallery.create({
      image: imageUrl,
      title, // ✅ SAVE TITLE
    });

    res.status(201).json(image);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
});


// ✅ GET ALL IMAGES
router.get("/", async (req, res) => {
  try {
    const images = await Gallery.find().sort({ createdAt: -1 });
    res.json(images);
  } catch (error) {
    res.status(500).json({ message: "Error fetching gallery" });
  }
});


// ✅ DELETE IMAGE (optional)
router.delete("/:id", async (req, res) => {
  await Gallery.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;