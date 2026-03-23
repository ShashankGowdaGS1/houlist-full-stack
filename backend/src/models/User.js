import mongoose from "mongoose";

// ✅ Create schema
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// ✅ Create model
const User = mongoose.model("User", userSchema);

// ✅ Export
export default User;