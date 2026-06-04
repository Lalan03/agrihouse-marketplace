import noProduct from "../../assets/illustrations/no-product.svg";

const EmptyState = ({
  title = "No Data Found",
  description = "Nothing available at the moment.",
}) => {
  return (
    <div className="text-center py-20">
      <img
        src={noProduct}
        alt="empty"
        className="w-40 mx-auto"
      />

      <h2 className="text-2xl font-bold mt-6">
        {title}
      </h2>

      <p className="text-gray-500 mt-3">
        {description}
      </p>
    </div>
  );
};

export default EmptyState;