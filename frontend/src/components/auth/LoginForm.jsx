import { useState } from "react";
import { useNavigate } from "react-router-dom";

import loginBanner from "../../assets/images/auth/login-banner.jpg";

import { loginUser } from "../../services/authService";

import useAuth from "../../hooks/useAuth";

const LoginForm = () => {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [formData, setFormData] =
    useState({
      email: "",
      password: "",
    });

  const [loading, setLoading] =
    useState(false);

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

      const data =
        await loginUser(
          formData
        );

      login(
        data.token,
        data.user
      );

      if (
        data.user.role ===
        "farmer"
      ) {
        navigate(
          "/farmer/dashboard"
        );
      } else if (
        data.user.role ===
        "admin"
      ) {
        navigate(
          "/admin/dashboard"
        );
      } else {
        navigate(
          "/buyer/dashboard"
        );
      }
    } catch (error) {
      alert(
        error.response?.data
          ?.message ||
          "Login Failed"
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

          <div className="hidden lg:flex items-center justify-center p-6">
            <img
              src={loginBanner}
              alt="login"
              className="w-full h-[620px] object-cover rounded-3xl"
            />
          </div>

          {/* Login Form */}

          <div className="flex items-center justify-center p-8 lg:p-12">
            <div className="w-full max-w-xl">
              <h2 className="text-5xl font-bold text-gray-900">
                Welcome Back
              </h2>

              <p className="text-gray-500 mt-3 mb-8">
                Login to your
                AgriHouse account
              </p>

              <form
                onSubmit={
                  handleSubmit
                }
                className="space-y-5"
              >
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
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

                <button
                  type="submit"
                  disabled={
                    loading
                  }
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 rounded-xl transition duration-300"
                >
                  {loading
                    ? "Please Wait..."
                    : "Login"}
                </button>

                <p className="text-center text-gray-500 text-sm">
                  Don't have an account?{" "}
                  <span
                    onClick={() =>
                      navigate(
                        "/register"
                      )
                    }
                    className="text-green-600 font-medium cursor-pointer hover:underline"
                  >
                    Register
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

export default LoginForm;