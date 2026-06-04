import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import wishlistRoutes from "./routes/wishlistRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

import {
  notFound,
  errorHandler,
} from "./middleware/errorMiddleware.js";

dotenv.config();

connectDB();

const app = express();

/* --------------------------
   Middlewares
-------------------------- */

app.use(
  cors({
    origin: "*",
    credentials: true,
  })
);

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);

app.use(morgan("dev"));

/* --------------------------
   Static Uploads
-------------------------- */

app.use(
  "/uploads",
  express.static("uploads")
);

/* --------------------------
   Root Route
-------------------------- */

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message:
      "AgriHouse Farmer Marketplace API Running",
    version: "1.0.0",
  });
});

/* --------------------------
   API Routes
-------------------------- */

app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/products",
  productRoutes
);

app.use(
  "/api/users",
  userRoutes
);

app.use(
  "/api/wishlist",
  wishlistRoutes
);

app.use(
  "/api/dashboard",
  dashboardRoutes
);

app.use(
  "/api/admin",
  adminRoutes
);

/* --------------------------
   Health Check
-------------------------- */

app.get(
  "/api/health",
  (req, res) => {
    res.status(200).json({
      success: true,
      message:
        "Server Healthy",
    });
  }
);

/* --------------------------
   Error Middleware
-------------------------- */

app.use(notFound);

app.use(errorHandler);

/* --------------------------
   Server Start
-------------------------- */

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `🚀 Server running on port ${PORT}`
  );
});