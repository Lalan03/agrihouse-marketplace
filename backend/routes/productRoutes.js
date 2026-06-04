import express from "express";

import {
  addProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getFeaturedProducts,
  getFarmerProducts,
} from "../controllers/productController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

import uploadProduct from "../utils/productUpload.js";

const router = express.Router();

/* Public Routes */

// Featured Products
router.get(
  "/featured",
  getFeaturedProducts
);

// All Products (Search + Filter + Pagination)
router.get(
  "/",
  getProducts
);

// Single Product
router.get(
  "/:id",
  getProductById
);

/* Farmer Routes */

// My Products
router.get(
  "/farmer/my-products",
  protect,
  authorize("farmer"),
  getFarmerProducts
);

// Add Product
router.post(
  "/",
  protect,
  authorize("farmer"),
  uploadProduct.single("image"),
  addProduct
);

// Update Product
router.put(
  "/:id",
  protect,
  authorize("farmer"),
  uploadProduct.single("image"),
  updateProduct
);

// Delete Product
router.delete(
  "/:id",
  protect,
  authorize("farmer", "admin"),
  deleteProduct
);

export default router;