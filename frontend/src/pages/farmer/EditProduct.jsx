import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import Navbar from "../../components/layout/Navbar";

import API from "../../services/api";

const EditProduct = () => {
  const { id } =
    useParams();

  const navigate =
    useNavigate();

  const [loading, setLoading] =
    useState(false);

  const [preview, setPreview] =
    useState("");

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

  useEffect(() => {
    const fetchProduct =
      async () => {
        try {
          const res =
            await API.get(
              `/products/${id}`
            );

          const product =
            res.data.product;

          setFormData({
            productName:
              product.productName,
            category:
              product.category,
            description:
              product.description,
            quantity:
              product.quantity,
            price:
              product.price,
            location:
              product.location,
            image: null,
          });

          setPreview(
            `http://localhost:5000${product.image}`
          );
        } catch (error) {
          console.log(error);
        }
      };

    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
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
          if (
            formData[key] !==
            null
          ) {
            data.append(
              key,
              formData[key]
            );
          }
        });

        await API.put(
          `/products/${id}`,
          data,
          {
            headers: {
              "Content-Type":
                "multipart/form-data",
            },
          }
        );

        alert(
          "Product Updated Successfully"
        );

        navigate(
          "/farmer/dashboard"
        );
      } catch (error) {
        alert(
          error.response?.data
            ?.message ||
            "Update Failed"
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
              Edit Product
            </h1>

            <p className="text-gray-500 mb-8">
              Update your product
              details.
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
                  placeholder="Quantity"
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
                  placeholder="Price"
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

              <input
                type="file"
                accept="image/*"
                onChange={
                  handleImage
                }
                className="w-full border rounded-xl p-4"
              />

              {preview && (
                <img
                  src={preview}
                  alt="preview"
                  className="w-48 h-48 object-cover rounded-xl"
                />
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-semibold"
              >
                {loading
                  ? "Updating..."
                  : "Update Product"}
              </button>

            </form>

          </div>

        </div>
      </div>
    </>
  );
};

export default EditProduct;