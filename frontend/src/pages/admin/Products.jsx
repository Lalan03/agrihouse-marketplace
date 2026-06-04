import {
  useEffect,
  useState,
} from "react";

import Navbar from "../../components/layout/Navbar";

import {
  getProducts,
  deleteProduct,
} from "../../services/adminService";

const Products = () => {
  const [products, setProducts] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const loadProducts =
    async () => {
      try {
        const data =
          await getProducts();

        setProducts(
          data.products || []
        );
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

  const handleDelete =
    async (id) => {
      const confirmDelete =
        window.confirm(
          "Are you sure you want to delete this product?"
        );

      if (!confirmDelete)
        return;

      try {
        await deleteProduct(id);

        setProducts(
          products.filter(
            (product) =>
              product._id !== id
          )
        );
      } catch (error) {
        console.log(error);
      }
    };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <>
      <Navbar />

      <div className="bg-slate-50 min-h-screen">
        <div className="container-custom py-10">

          {/* Header */}

          <div className="mb-10">
            <h1 className="text-4xl font-bold">
              Product Management 📦
            </h1>

            <p className="text-gray-500 mt-2">
              Manage all products listed on the marketplace.
            </p>
          </div>

          {/* Stats */}

          <div className="grid md:grid-cols-3 gap-6 mb-8">

            <div className="bg-white p-6 rounded-2xl card-shadow">
              <h3 className="text-gray-500">
                Total Products
              </h3>

              <p className="text-4xl font-bold text-green-600 mt-3">
                {products.length}
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl card-shadow">
              <h3 className="text-gray-500">
                Categories
              </h3>

              <p className="text-4xl font-bold text-blue-600 mt-3">
                5
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl card-shadow">
              <h3 className="text-gray-500">
                Active Listings
              </h3>

              <p className="text-4xl font-bold text-orange-500 mt-3">
                {products.length}
              </p>
            </div>

          </div>

          {/* Product Table */}

          <div className="bg-white rounded-2xl overflow-hidden card-shadow">

            <div className="p-6 border-b">
              <h2 className="text-2xl font-bold">
                All Products
              </h2>
            </div>

            {loading ? (
              <div className="text-center py-20">
                Loading Products...
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20">

                <div className="text-7xl mb-4">
                  📦
                </div>

                <h3 className="text-2xl font-semibold">
                  No Products Found
                </h3>

                <p className="text-gray-500 mt-3">
                  Products added by farmers will appear here.
                </p>

              </div>
            ) : (
              <div className="overflow-x-auto">

                <table className="w-full">

                  <thead>
                    <tr className="bg-gray-100">

                      <th className="p-4 text-left">
                        Product
                      </th>

                      <th className="p-4 text-left">
                        Category
                      </th>

                      <th className="p-4 text-left">
                        Quantity
                      </th>

                      <th className="p-4 text-left">
                        Price
                      </th>

                      <th className="p-4 text-left">
                        Location
                      </th>

                      <th className="p-4 text-center">
                        Action
                      </th>

                    </tr>
                  </thead>

                  <tbody>

                    {products.map(
                      (product) => (
                        <tr
                          key={
                            product._id
                          }
                          className="border-b hover:bg-gray-50"
                        >
                          <td className="p-4 font-medium">
                            {
                              product.productName
                            }
                          </td>

                          <td className="p-4">
                            {
                              product.category
                            }
                          </td>

                          <td className="p-4">
                            {
                              product.quantity
                            }
                          </td>

                          <td className="p-4 text-green-600 font-semibold">
                            ₹
                            {
                              product.price
                            }
                          </td>

                          <td className="p-4">
                            {
                              product.location
                            }
                          </td>

                          <td className="p-4 text-center">
                            <button
                              onClick={() =>
                                handleDelete(
                                  product._id
                                )
                              }
                              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      )
                    )}

                  </tbody>

                </table>

              </div>
            )}

          </div>

        </div>
      </div>
    </>
  );
};

export default Products;