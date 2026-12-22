import express from "express";

import {
  register,
  login,
  logout,
  getProfile
} from "../controllers/authControllers.js";

import authMiddleware from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

import {
  uploadProfileImage
} from "../controllers/profileController.js";

const router = express.Router();

router.post("/register", register);

router.post("/login", login);

router.post("/logout", logout);

router.get("/me", authMiddleware, getProfile);
// Upload profile picture
router.put(
  "/profile-picture",
  authMiddleware,
  upload.single("profileImage"),
  uploadProfileImage
);

export default router;