import express from "express";

import {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
} from "../controllers/wishlistController.js";

import { protect } from "../middleware/authMiddleware.js";

import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get(
  "/",
  protect,
  authorize("buyer"),
  getWishlist
);

router.post(
  "/add",
  protect,
  authorize("buyer"),
  addToWishlist
);

router.delete(
  "/remove/:productId",
  protect,
  authorize("buyer"),
  removeFromWishlist
);

export default router;