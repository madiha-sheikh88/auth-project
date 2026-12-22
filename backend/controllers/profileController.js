import User from "../models/User.js";
import cloudinary from "../config/cloudinary.js";
import { Readable } from "stream";

const uploadProfileImage = async (req, res) => {
  try {

    // Check whether a picture was selected
    if (!req.file) {
      return res.status(400).json({
        message: "Please select an image"
      });
    }

    // Find the currently logged-in user
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    // Upload image to Cloudinary
    const result = await new Promise((resolve, reject) => {

      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "auth-project-profiles",
          resource_type: "image"
        },
        (error, result) => {
          if (error) {
            reject(error);
          } else {
            resolve(result);
          }
        }
      );

      Readable.from(req.file.buffer).pipe(uploadStream);

    });

    // Save new image information in MongoDB
    const oldPublicId = user.profileImagePublicId;

    user.profileImage = result.secure_url;
    user.profileImagePublicId = result.public_id;

    await user.save();

    // Delete old image after successfully saving new one
    if (oldPublicId) {
      try {
        await cloudinary.uploader.destroy(oldPublicId);
      } catch (error) {
        console.error("Old image deletion failed:", error);
      }
    }

    return res.status(200).json({
      message: "Profile picture uploaded successfully",
      profileImage: user.profileImage
    });

  } catch (error) {
    console.error("Profile upload error:", error);

    return res.status(500).json({
      message: "Image upload failed"
    });
  }
};

export { uploadProfileImage };
