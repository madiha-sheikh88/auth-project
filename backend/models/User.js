import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: true,
    select: false
  }

}, { timestamps: true });

const User = mongoose.model("User", userSchema);

// console.log("Collection Name:", User.collection.name);

export default User;