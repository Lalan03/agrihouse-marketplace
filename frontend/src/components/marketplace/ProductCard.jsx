import { Link } from "react-router-dom";

import formatPrice from "../../utils/formatPrice";

const ProductCard = ({
  product,
}) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden card-shadow">
      <img
        src={`http://localhost:5000${product.image}`}
        alt={
          product.productName
        }
        className="h-60 w-full object-cover"
      />

      <div className="p-5">
        <h3 className="font-bold text-lg">
          {product.productName}
        </h3>

        <p className="text-gray-500 mt-2">
          {product.category}
        </p>

        <p className="font-semibold text-green-600 mt-2">
          {formatPrice(
            product.price
          )}
        </p>

        <p className="text-sm mt-2">
          {product.location}
        </p>

        <Link
          to={`/product/${product._id}`}
          className="block text-center bg-green-600 text-white mt-4 py-3 rounded-xl"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;