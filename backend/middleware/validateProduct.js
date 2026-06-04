export const validateProduct = (
  req,
  res,
  next
) => {
  const {
    productName,
    category,
    description,
    quantity,
    price,
  } = req.body;

  if (
    !productName ||
    !category ||
    !description ||
    !quantity ||
    !price
  ) {
    return res.status(400).json({
      success: false,
      message:
        "All product fields are required",
    });
  }

  next();
};