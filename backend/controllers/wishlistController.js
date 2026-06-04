import Wishlist from "../models/Wishlist.js";

export const getWishlist =
  async (req, res) => {
    try {
      const wishlist =
        await Wishlist.findOne({
          buyerId:
            req.user._id,
        }).populate(
          "products"
        );

      res.json({
        success: true,
        wishlist,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };

export const addToWishlist =
  async (req, res) => {
    try {
      const { productId } =
        req.body;

      let wishlist =
        await Wishlist.findOne({
          buyerId:
            req.user._id,
        });

      if (!wishlist) {
        wishlist =
          await Wishlist.create({
            buyerId:
              req.user._id,
            products: [],
          });
      }

      if (
        !wishlist.products.includes(
          productId
        )
      ) {
        wishlist.products.push(
          productId
        );
      }

      await wishlist.save();

      res.json({
        success: true,
        message:
          "Added to wishlist",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };

export const removeFromWishlist =
  async (req, res) => {
    try {
      const wishlist =
        await Wishlist.findOne({
          buyerId:
            req.user._id,
        });

      if (!wishlist) {
        return res.status(404).json({
          success: false,
          message:
            "Wishlist not found",
        });
      }

      wishlist.products =
        wishlist.products.filter(
          (item) =>
            item.toString() !==
            req.params.productId
        );

      await wishlist.save();

      res.json({
        success: true,
        message:
          "Removed from wishlist",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };