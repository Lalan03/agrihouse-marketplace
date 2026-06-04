import {
  PRODUCT_CATEGORIES,
} from "../../utils/constants";

const ProductFilter = ({
  category,
  setCategory,
}) => {
  return (
    <select
      value={category}
      onChange={(e) =>
        setCategory(
          e.target.value
        )
      }
      className="w-full border rounded-xl p-4"
    >
      <option value="">
        All Categories
      </option>

      {PRODUCT_CATEGORIES.map(
        (item) => (
          <option
            key={item}
            value={item}
          >
            {item}
          </option>
        )
      )}
    </select>
  );
};

export default ProductFilter;