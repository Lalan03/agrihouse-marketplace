import { useState } from "react";
import { useNavigate } from "react-router-dom";

import registerImage from "../../assets/images/auth/register-side-image.png";

import { registerUser } from "../../services/authService";

const RegisterForm = () => {
  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(false);

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      password: "",
      phone: "",
      address: "",
      role: "buyer",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (
    e
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      await registerUser(
        formData
      );

      alert(
        "Registration Successful"
      );

      navigate("/login");
    } catch (error) {
      alert(
        error.response?.data
          ?.message ||
          "Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-slate-50 flex items-center justify-center py-4 px-4">
      <div className="w-full max-w-7xl">
        <div className="grid lg:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-2xl">
          
          {/* Left Image */}

          <div className="hidden lg:block h-full items-center justify-center p-6">
            <img
              src={registerImage}
              alt="register"
              className="w-full h-[650px] object-cover rounded-3xl"
            />
          </div>

          {/* Right Form */}

          <div className="flex items-center justify-center p-8 lg:p-12">
            <div className="w-full max-w-xl">
              <h2 className="text-5xl font-bold text-gray-900">
                Create Account
              </h2>

              <p className="text-gray-500 mt-3 mb-8">
                Join AgriHouse today
              </p>

              <form
                onSubmit={
                  handleSubmit
                }
                className="space-y-5"
              >
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={
                    formData.name
                  }
                  onChange={
                    handleChange
                  }
                  required
                  className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-200 transition"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={
                    formData.email
                  }
                  onChange={
                    handleChange
                  }
                  required
                  className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-200 transition"
                />

                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={
                    formData.password
                  }
                  onChange={
                    handleChange
                  }
                  required
                  className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-200 transition"
                />

                <input
                  type="text"
                  name="phone"
                  placeholder="Phone Number"
                  value={
                    formData.phone
                  }
                  onChange={
                    handleChange
                  }
                  className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-200 transition"
                />

                <input
                  type="text"
                  name="address"
                  placeholder="Address"
                  value={
                    formData.address
                  }
                  onChange={
                    handleChange
                  }
                  className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-200 transition"
                />

                <select
                  name="role"
                  value={
                    formData.role
                  }
                  onChange={
                    handleChange
                  }
                  className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-200 transition"
                >
                  <option value="buyer">
                    Buyer
                  </option>

                  <option value="farmer">
                    Farmer
                  </option>
                </select>

                <button
                  type="submit"
                  disabled={
                    loading
                  }
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 rounded-xl transition duration-300"
                >
                  {loading
                    ? "Creating Account..."
                    : "Create Account"}
                </button>

                <p className="text-center text-gray-500 text-sm">
                  Already have an account?{" "}
                  <span
                    onClick={() =>
                      navigate(
                        "/login"
                      )
                    }
                    className="text-green-600 font-medium cursor-pointer hover:underline"
                  >
                    Login
                  </span>
                </p>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default RegisterForm;