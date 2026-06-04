import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
} from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import {
  getProductById,
} from "../services/productService";

import formatPrice from "../utils/formatPrice";

import productMain from "../assets/images/product-details/product-main.jpg";
import thumb1 from "../assets/images/product-details/thumb1.jpg";
import thumb2 from "../assets/images/product-details/thumb2.jpg";
import thumb3 from "../assets/images/product-details/thumb3.jpg";
import thumb4 from "../assets/images/product-details/thumb4.jpg";

const ProductDetails = () => {
  const { id } =
    useParams();

  const [loading, setLoading] =
    useState(true);

  const [product, setProduct] =
    useState(null);

  const [selectedImage,
    setSelectedImage] =
    useState("");

  const thumbnails = [
    thumb1,
    thumb2,
    thumb3,
    thumb4,
  ];

  const fetchProduct =
    async () => {
      try {
        setLoading(true);

        const data =
          await getProductById(
            id
          );

        setProduct(
          data.product
        );

        setSelectedImage(
          data.product.image
        );
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <>
        <Navbar />

        <div className="min-h-[70vh] flex items-center justify-center">
          <h2 className="text-2xl font-semibold">
            Loading Product...
          </h2>
        </div>

        <Footer />
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Navbar />

        <div className="min-h-[70vh] flex items-center justify-center">
          <h2 className="text-2xl font-semibold">
            Product Not Found
          </h2>
        </div>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Product Images */}

            <div>
              <img
                src={
                  selectedImage?.startsWith(
                    "/uploads"
                  )
                    ? `http://localhost:5000${selectedImage}`
                    : productMain
                }
                alt={
                  product.productName
                }
                className="w-full h-[500px] object-cover rounded-3xl"
              />

              <div className="grid grid-cols-4 gap-4 mt-5">
                {thumbnails.map(
                  (
                    image,
                    index
                  ) => (
                    <img
                      key={index}
                      src={image}
                      alt="thumb"
                      onClick={() =>
                        setSelectedImage(
                          image
                        )
                      }
                      className="h-24 rounded-xl object-cover cursor-pointer border"
                    />
                  )
                )}
              </div>
            </div>

            {/* Product Info */}

            <div>
              <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full">
                {
                  product.category
                }
              </span>

              <h1 className="text-5xl font-bold mt-5">
                {
                  product.productName
                }
              </h1>

              <h2 className="text-3xl font-bold text-green-600 mt-6">
                {formatPrice(
                  product.price
                )}
              </h2>

              <div className="space-y-4 mt-8">
                <p>
                  <strong>
                    Quantity:
                  </strong>{" "}
                  {
                    product.quantity
                  }{" "}
                  KG
                </p>

                <p>
                  <strong>
                    Location:
                  </strong>{" "}
                  {
                    product.location
                  }
                </p>

                <p>
                  <strong>
                    Views:
                  </strong>{" "}
                  {
                    product.views
                  }
                </p>

                <p>
                  <strong>
                    Status:
                  </strong>{" "}
                  {
                    product.status
                  }
                </p>
              </div>

              <div className="mt-8">
                <h3 className="text-2xl font-semibold mb-3">
                  Description
                </h3>

                <p className="text-gray-600 leading-8">
                  {
                    product.description
                  }
                </p>
              </div>

              {/* Farmer Info */}

              <div className="bg-white rounded-2xl card-shadow p-6 mt-10">
                <h3 className="text-2xl font-semibold mb-5">
                  Farmer Details
                </h3>

                <div className="space-y-3">
                  <p>
                    <strong>
                      Name:
                    </strong>{" "}
                    {
                      product
                        ?.farmerId
                        ?.name
                    }
                  </p>

                  <p>
                    <strong>
                      Email:
                    </strong>{" "}
                    {
                      product
                        ?.farmerId
                        ?.email
                    }
                  </p>

                  <p>
                    <strong>
                      Phone:
                    </strong>{" "}
                    {
                      product
                        ?.farmerId
                        ?.phone
                    }
                  </p>
                </div>

                <button className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl">
                  Contact Seller
                </button>
              </div>
            </div>
          </div>

          {/* Related Products */}

          <div className="mt-24">
            <h2 className="text-4xl font-bold mb-10">
              Related Products
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                thumb1,
                thumb2,
                thumb3,
                thumb4,
              ].map(
                (
                  image,
                  index
                ) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl overflow-hidden card-shadow"
                  >
                    <img
                      src={image}
                      alt="product"
                      className="h-56 w-full object-cover"
                    />

                    <div className="p-4">
                      <h3 className="font-semibold">
                        Fresh Farm Product
                      </h3>

                      <p className="text-green-600 font-bold mt-2">
                        ₹50/kg
                      </p>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default ProductDetails;