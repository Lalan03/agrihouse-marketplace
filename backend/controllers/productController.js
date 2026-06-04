import Product from "../models/Product.js";

/* ----------------------------------
   Add Product
----------------------------------- */

export const addProduct = async (
  req,
  res
) => {
  try {
    const {
      productName,
      category,
      description,
      quantity,
      price,
      location,
    } = req.body;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message:
          "Product image is required",
      });
    }

    const product =
      await Product.create({
        productName,
        category,
        description,
        quantity,
        price,
        location,
        image: `/uploads/products/${req.file.filename}`,
        farmerId: req.user._id,
      });

    res.status(201).json({
      success: true,
      message:
        "Product added successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ----------------------------------
   Get Products
----------------------------------- */

export const getProducts = async (
  req,
  res
) => {
  try {
    const page =
      Number(req.query.page) || 1;

    const limit =
      Number(req.query.limit) || 8;

    const skip =
      (page - 1) * limit;

    const search =
      req.query.search || "";

    const category =
      req.query.category || "";

    let query = {
      status: "active",
    };

    if (search) {
      query.productName = {
        $regex: search,
        $options: "i",
      };
    }

    if (category) {
      query.category = category;
    }

    const totalProducts =
      await Product.countDocuments(
        query
      );

    const products =
      await Product.find(query)
        .populate(
          "farmerId",
          "name phone"
        )
        .sort({
          createdAt: -1,
        })
        .skip(skip)
        .limit(limit);

    res.status(200).json({
      success: true,
      page,
      totalPages: Math.ceil(
        totalProducts / limit
      ),
      totalProducts,
      products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ----------------------------------
   Featured Products
----------------------------------- */

export const getFeaturedProducts =
  async (req, res) => {
    try {
      const products =
        await Product.find({
          isFeatured: true,
        })
          .populate(
            "farmerId",
            "name"
          )
          .limit(8);

      res.json({
        success: true,
        products,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };

/* ----------------------------------
   Get Product By Id
----------------------------------- */

export const getProductById =
  async (req, res) => {
    try {
      const product =
        await Product.findById(
          req.params.id
        ).populate(
          "farmerId",
          "name email phone address"
        );

      if (!product) {
        return res.status(404).json({
          success: false,
          message:
            "Product not found",
        });
      }

      product.views += 1;

      await product.save();

      res.status(200).json({
        success: true,
        product,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };

/* ----------------------------------
   Update Product
----------------------------------- */

export const updateProduct =
  async (req, res) => {
    try {
      const product =
        await Product.findById(
          req.params.id
        );

      if (!product) {
        return res.status(404).json({
          success: false,
          message:
            "Product not found",
        });
      }

      if (
        product.farmerId.toString() !==
        req.user._id.toString()
      ) {
        return res.status(403).json({
          success: false,
          message:
            "Access denied",
        });
      }

      product.productName =
        req.body.productName ||
        product.productName;

      product.category =
        req.body.category ||
        product.category;

      product.description =
        req.body.description ||
        product.description;

      product.quantity =
        req.body.quantity ||
        product.quantity;

      product.price =
        req.body.price ||
        product.price;

      product.location =
        req.body.location ||
        product.location;

      product.status =
        req.body.status ||
        product.status;

      if (req.file) {
        product.image = `/uploads/products/${req.file.filename}`;
      }

      const updatedProduct =
        await product.save();

      res.json({
        success: true,
        message:
          "Product updated successfully",
        product:
          updatedProduct,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };

/* ----------------------------------
   Delete Product
----------------------------------- */

export const deleteProduct =
  async (req, res) => {
    try {
      const product =
        await Product.findById(
          req.params.id
        );

      if (!product) {
        return res.status(404).json({
          success: false,
          message:
            "Product not found",
        });
      }

      if (
        req.user.role !==
          "admin" &&
        product.farmerId.toString() !==
          req.user._id.toString()
      ) {
        return res.status(403).json({
          success: false,
          message:
            "Access denied",
        });
      }

      await product.deleteOne();

      res.json({
        success: true,
        message:
          "Product deleted successfully",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };

/* ----------------------------------
   Farmer Products
----------------------------------- */

export const getFarmerProducts =
  async (req, res) => {
    try {
      const products =
        await Product.find({
          farmerId:
            req.user._id,
        }).sort({
          createdAt: -1,
        });

      res.json({
        success: true,
        count:
          products.length,
        products,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };