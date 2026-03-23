import multer from "multer";

// store file in memory (temporary)
const storage = multer.memoryStorage();

const upload = multer({ 
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

export default upload;