import User from "../models/User.js";
import Product from "../models/Product.js";

export const adminDashboard =
  async (req, res) => {
    try {
      const totalUsers =
        await User.countDocuments();

      const totalFarmers =
        await User.countDocuments({
          role: "farmer",
        });

      const totalBuyers =
        await User.countDocuments({
          role: "buyer",
        });

      const totalProducts =
        await Product.countDocuments();

      const activeProducts =
        await Product.countDocuments(
          {
            status: "active",
          }
        );

      res.json({
        success: true,
        totalUsers,
        totalFarmers,
        totalBuyers,
        totalProducts,
        activeProducts,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };