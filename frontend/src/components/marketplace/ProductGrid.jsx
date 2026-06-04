import ProductCard from "./ProductCard";
import EmptyState from "../common/EmptyState";

const ProductGrid = ({
  products,
}) => {
if (!products?.length) {
  return (
    <EmptyState
      title="No Products Found"
      description="Try changing search or category filters."
    />
  );
}

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
      {products.map(
        (product) => (
          <ProductCard
            key={
              product._id
            }
            product={product}
          />
        )
      )}
    </div>
  );
};

export default ProductGrid;