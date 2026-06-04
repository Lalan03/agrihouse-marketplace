import Product from "../models/Product.js";

export const farmerDashboard =
  async (req, res) => {
    try {
      const products =
        await Product.find({
          farmerId:
            req.user._id,
        });

      const totalProducts =
        products.length;

      const totalViews =
        products.reduce(
          (sum, item) =>
            sum + item.views,
          0
        );

      const totalRevenue =
        products
          .filter(
            (item) =>
              item.status ===
              "sold"
          )
          .reduce(
            (sum, item) =>
              sum + item.price,
            0
          );

      res.json({
        success: true,
        totalProducts,
        totalViews,
        totalRevenue,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };