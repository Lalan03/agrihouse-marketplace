import {
  useEffect,
  useState,
} from "react";

import Navbar from "../../components/layout/Navbar";

import {
  getWishlist,
  removeWishlist,
} from "../../services/wishlistService";

const Wishlist = () => {
  const [products, setProducts] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const fetchWishlist =
    async () => {
      try {
        const data =
          await getWishlist();

        setProducts(
          data?.wishlist
            ?.products || []
        );
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

  const handleRemove =
    async (id) => {
      try {
        await removeWishlist(id);

        setProducts((prev) =>
          prev.filter(
            (item) =>
              item._id !== id
          )
        );
      } catch (error) {
        console.log(error);
      }
    };

  useEffect(() => {
    fetchWishlist();
  }, []);

  return (
    <>
      <Navbar />

      <div className="bg-slate-50 min-h-screen">
        <div className="container-custom py-10">

          {/* Header */}

          <div className="flex items-center justify-between mb-10">
            <div>
              <h1 className="text-4xl font-bold">
                My Wishlist ❤️
              </h1>

              <p className="text-gray-500 mt-2">
                Products you saved for later.
              </p>
            </div>

            <div className="bg-white px-6 py-4 rounded-2xl card-shadow">
              <p className="text-gray-500">
                Total Items
              </p>

              <h3 className="text-3xl font-bold text-green-600">
                {products.length}
              </h3>
            </div>
          </div>

          {/* Loading */}

          {loading ? (
            <div className="text-center py-20">
              <h2 className="text-2xl font-semibold">
                Loading Wishlist...
              </h2>
            </div>
          ) : products.length === 0 ? (
            <div className="bg-white rounded-3xl p-16 text-center card-shadow">

              <div className="text-7xl mb-5">
                💚
              </div>

              <h2 className="text-3xl font-bold">
                Your Wishlist is Empty
              </h2>

              <p className="text-gray-500 mt-3">
                Start adding products from
                marketplace.
              </p>

            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

              {products.map(
                (product) => (
                  <div
                    key={
                      product._id
                    }
                    className="bg-white rounded-3xl overflow-hidden card-shadow hover:shadow-xl transition"
                  >
                    <img
                      src={`http://localhost:5000${product.image}`}
                      alt={
                        product.productName
                      }
                      className="h-56 w-full object-cover"
                    />

                    <div className="p-5">

                      <h3 className="font-bold text-lg">
                        {
                          product.productName
                        }
                      </h3>

                      <p className="text-gray-500 mt-2">
                        {
                          product.category
                        }
                      </p>

                      <p className="text-green-600 font-bold text-xl mt-3">
                        ₹
                        {
                          product.price
                        }
                        /kg
                      </p>

                      <button
                        onClick={() =>
                          handleRemove(
                            product._id
                          )
                        }
                        className="w-full mt-5 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl transition"
                      >
                        Remove From Wishlist
                      </button>

                    </div>
                  </div>
                )
              )}

            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Wishlist;