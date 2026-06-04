import {
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

import Navbar from "../../components/layout/Navbar";

import API from "../../services/api";

const AddProduct = () => {
  const navigate =
    useNavigate();

  const [loading, setLoading] =
    useState(false);

  const [preview, setPreview] =
    useState(null);

  const [formData, setFormData] =
    useState({
      productName: "",
      category: "",
      description: "",
      quantity: "",
      price: "",
      location: "",
      image: null,
    });

  const handleChange = (e) => {
    const {
      name,
      value,
    } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleImage = (e) => {
    const file =
      e.target.files[0];

    if (file) {
      setFormData({
        ...formData,
        image: file,
      });

      setPreview(
        URL.createObjectURL(file)
      );
    }
  };

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      try {
        setLoading(true);

        const data =
          new FormData();

        Object.keys(
          formData
        ).forEach((key) => {
          data.append(
            key,
            formData[key]
          );
        });

        await API.post(
          "/products",
          data,
          {
            headers: {
              "Content-Type":
                "multipart/form-data",
            },
          }
        );

        alert(
          "Product Added Successfully"
        );

        navigate(
          "/farmer/dashboard"
        );
      } catch (error) {
        alert(
          error.response?.data
            ?.message ||
            "Failed to add product"
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <>
      <Navbar />

      <div className="bg-slate-50 min-h-screen">
        <div className="container-custom py-10">

          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 card-shadow">

            <h1 className="text-4xl font-bold mb-2">
              Add Product
            </h1>

            <p className="text-gray-500 mb-8">
              Add your farm products to
              the marketplace.
            </p>

            <form
              onSubmit={
                handleSubmit
              }
              className="space-y-6"
            >

              <input
                type="text"
                name="productName"
                placeholder="Product Name"
                value={
                  formData.productName
                }
                onChange={
                  handleChange
                }
                required
                className="w-full border rounded-xl p-4"
              />

              <select
                name="category"
                value={
                  formData.category
                }
                onChange={
                  handleChange
                }
                required
                className="w-full border rounded-xl p-4"
              >
                <option value="">
                  Select Category
                </option>

                <option value="Vegetables">
                  Vegetables
                </option>

                <option value="Fruits">
                  Fruits
                </option>

                <option value="Grains">
                  Grains
                </option>

                <option value="Dairy">
                  Dairy
                </option>

                <option value="Spices">
                  Spices
                </option>
              </select>

              <textarea
                rows="5"
                name="description"
                placeholder="Product Description"
                value={
                  formData.description
                }
                onChange={
                  handleChange
                }
                required
                className="w-full border rounded-xl p-4"
              />

              <div className="grid md:grid-cols-2 gap-6">

                <input
                  type="number"
                  name="quantity"
                  placeholder="Quantity (Kg)"
                  value={
                    formData.quantity
                  }
                  onChange={
                    handleChange
                  }
                  required
                  className="w-full border rounded-xl p-4"
                />

                <input
                  type="number"
                  name="price"
                  placeholder="Price (₹)"
                  value={
                    formData.price
                  }
                  onChange={
                    handleChange
                  }
                  required
                  className="w-full border rounded-xl p-4"
                />

              </div>

              <input
                type="text"
                name="location"
                placeholder="Location"
                value={
                  formData.location
                }
                onChange={
                  handleChange
                }
                required
                className="w-full border rounded-xl p-4"
              />

              <div>
                <label className="block font-medium mb-3">
                  Product Image
                </label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={
                    handleImage
                  }
                  required
                  className="w-full border rounded-xl p-4"
                />

                {preview && (
                  <img
                    src={preview}
                    alt="preview"
                    className="w-48 h-48 object-cover rounded-xl mt-4"
                  />
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-semibold"
              >
                {loading
                  ? "Adding Product..."
                  : "Add Product"}
              </button>

            </form>

          </div>

        </div>
      </div>
    </>
  );
};

export default AddProduct;