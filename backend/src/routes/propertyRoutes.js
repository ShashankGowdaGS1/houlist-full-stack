import express from "express";
import Property from "../models/Property.js";
import upload from "../middleware/upload.js";
import cloudinary from "../utils/cloudinary.js";

const router = express.Router();


// ✅ CREATE PROPERTY (MULTIPLE IMAGES)
router.post("/", upload.array("images", 10), async (req, res) => {
  try {
    const { title, price, location, beds, baths, sqft } = req.body;

    let imageUrls = [];

    // ✅ FIX: handle empty images safely
    if (req.files && req.files.length > 0) {
      imageUrls = await Promise.all(
        req.files.map((file) =>
          new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
              { folder: "houlist/properties" },
              (err, result) => {
                if (err) reject(err);
                else resolve(result.secure_url);
              }
            ).end(file.buffer);
          })
        )
      );
    }

    const property = await Property.create({
      title,
      price,
      location,
      beds,
      baths,
      sqft,
      images: imageUrls,
    });

    res.status(201).json(property);

  } catch (error) {
    console.error("CREATE PROPERTY ERROR:", error); // 🔥 IMPORTANT
    res.status(500).json({ message: error.message });
  }
});


// ✅ GET ALL PROPERTIES
router.get("/", async (req, res) => {
  const properties = await Property.find().sort({ createdAt: -1 });
  res.json(properties);
});


// ✅ DELETE PROPERTY
router.delete("/:id", async (req, res) => {
  await Property.findByIdAndDelete(req.params.id);
  res.json({ message: "Property deleted" });
});

// ✅ UPDATE PROPERTY
router.put("/:id", upload.array("images", 10), async (req, res) => {
  try {
    const { title, price, location, beds, baths, sqft } = req.body;

    let imageUrls = [];

    // ✅ If new images uploaded → upload to cloudinary
    if (req.files && req.files.length > 0) {
      imageUrls = await Promise.all(
        req.files.map((file) =>
          new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
              { folder: "houlist/properties" },
              (err, result) => {
                if (err) reject(err);
                else resolve(result.secure_url);
              }
            ).end(file.buffer);
          })
        )
      );
    }

    const existing = await Property.findById(req.params.id);

    const updated = await Property.findByIdAndUpdate(
      req.params.id,
      {
        title,
        price,
        location,
        beds,
        baths,
        sqft,
        images: imageUrls.length > 0 ? imageUrls : existing.images,
      },
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error updating property" });
  }
});

export default router;