import Property from "../models/Property.js";


// ✅ CREATE PROPERTY
const createProperty = async (req, res) => {
  try {
    const property = await Property.create(req.body);
    res.status(201).json(property);
  } catch (error) {
    res.status(500).json({ message: "Error creating property" });
  }
};


// ✅ GET ALL PROPERTIES
const getProperties = async (req, res) => {
  try {
    const properties = await Property.find().sort({ createdAt: -1 });
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: "Error fetching properties" });
  }
};


// ✅ GET SINGLE PROPERTY (NEW 🔥)
const getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    res.json(property);
  } catch (error) {
    res.status(500).json({ message: "Error fetching property" });
  }
};


// ✅ UPDATE PROPERTY (NEW 🔥)
const updateProperty = async (req, res) => {
  try {
    const updated = await Property.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Error updating property" });
  }
};


// ✅ DELETE PROPERTY
const deleteProperty = async (req, res) => {
  try {
    await Property.findByIdAndDelete(req.params.id);
    res.json({ message: "Property deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting property" });
  }
};


// ✅ EXPORT (ES MODULE)
export {
  createProperty,
  getProperties,
  getPropertyById,
  updateProperty,
  deleteProperty,
};