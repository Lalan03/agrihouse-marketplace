import express from "express";

import { protect } from "../middleware/authMiddleware.js";

import { authorize } from "../middleware/roleMiddleware.js";

import {
  farmerDashboard,
} from "../controllers/dashboardController.js";

const router = express.Router();

router.get(
  "/farmer",
  protect,
  authorize("farmer"),
  farmerDashboard
);

export default router;