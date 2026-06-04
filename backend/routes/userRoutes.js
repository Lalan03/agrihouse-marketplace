import express from "express";

import {
  getUsers,
  getUserById,
  updateProfile,
} from "../controllers/userController.js";

import { protect } from "../middleware/authMiddleware.js";

import { authorize } from "../middleware/roleMiddleware.js";

import uploadProfile from "../utils/profileUpload.js";

const router = express.Router();

router.get(
  "/",
  protect,
  authorize("admin"),
  getUsers
);

router.get(
  "/:id",
  protect,
  getUserById
);

router.put(
  "/profile/update",
  protect,
  uploadProfile.single(
    "profileImage"
  ),
  updateProfile
);

export default router;