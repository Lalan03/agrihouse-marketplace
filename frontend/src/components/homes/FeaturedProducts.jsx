import tomatoes from "../../assets/images/products/tomatoes.jpg";
import onion from "../../assets/images/products/onion.jpg";
import banana from "../../assets/images/products/banana.jpg";
import mango from "../../assets/images/products/mango.jpg";

const FeaturedProducts = () => {
  const products = [
    {
      image: tomatoes,
      name: "Fresh Tomatoes",
      price: "₹40/kg",
    },
    {
      image: onion,
      name: "Organic Onion",
      price: "₹30/kg",
    },
    {
      image: banana,
      name: "Banana",
      price: "₹60/dozen",
    },
    {
      image: mango,
      name: "Mango",
      price: "₹120/kg",
    },
  ];

  return (
    <section className="bg-gray-50 section-padding">
      <div className="container-custom">
        <h2 className="text-4xl font-bold text-center mt-8">
          Featured Products
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">
          {products.map((product) => (
            <div
              key={product.name}
              className="bg-white rounded-2xl overflow-hidden card-shadow"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-60 w-full object-cover"
              />

              <div className="p-5">
                <h3 className="font-semibold text-lg">
                  {product.name}
                </h3>

                <p className="text-green-600 font-bold mt-2">
                  {product.price}
                </p>

                <button className="w-full mt-4 bg-green-600 text-white py-3 rounded-xl">
                  View Product
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;