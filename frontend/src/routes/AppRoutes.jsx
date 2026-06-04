import {
  Routes,
  Route,
} from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Marketplace from "../pages/Marketplace";
import ProductDetails from "../pages/ProductDetails";
import NotFound from "../pages/NotFound";

/* Farmer */

import FarmerDashboard from "../pages/farmer/Dashboard";
import AddProduct from "../pages/farmer/AddProduct";
import EditProduct from "../pages/farmer/EditProduct";
import FarmerOrders from "../pages/farmer/Orders";
import FarmerProfile from "../pages/farmer/Profile";

/* Buyer */

import BuyerDashboard from "../pages/buyer/Dashboard";
import BuyerWishlist from "../pages/buyer/Wishlist";
import BuyerOrders from "../pages/buyer/Orders";
import BuyerProfile from "../pages/buyer/Profile";

/* Admin */

import AdminDashboard from "../pages/admin/Dashboard";
import AdminUsers from "../pages/admin/Users";
import AdminProducts from "../pages/admin/Products";
import AdminReports from "../pages/admin/Reports";

/* Route Protection */

import PrivateRoute from "./PrivateRoute";
import RoleRoute from "./RoleRoute";

const AppRoutes = () => {
  return (
    <Routes>
      {/* =========================
          Public Routes
      ========================= */}

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/marketplace"
        element={<Marketplace />}
      />

      <Route
        path="/product/:id"
        element={<ProductDetails />}
      />

      {/* =========================
          Farmer Routes
      ========================= */}

      <Route
        path="/farmer/dashboard"
        element={
          <PrivateRoute>
            <RoleRoute role="farmer">
              <FarmerDashboard />
            </RoleRoute>
          </PrivateRoute>
        }
      />

      <Route
        path="/farmer/add-product"
        element={
          <PrivateRoute>
            <RoleRoute role="farmer">
              <AddProduct />
            </RoleRoute>
          </PrivateRoute>
        }
      />

      <Route
        path="/farmer/edit-product/:id"
        element={
          <PrivateRoute>
            <RoleRoute role="farmer">
              <EditProduct />
            </RoleRoute>
          </PrivateRoute>
        }
      />

      <Route
        path="/farmer/orders"
        element={
          <PrivateRoute>
            <RoleRoute role="farmer">
              <FarmerOrders />
            </RoleRoute>
          </PrivateRoute>
        }
      />

      <Route
        path="/farmer/profile"
        element={
          <PrivateRoute>
            <RoleRoute role="farmer">
              <FarmerProfile />
            </RoleRoute>
          </PrivateRoute>
        }
      />

      {/* =========================
          Buyer Routes
      ========================= */}

      <Route
        path="/buyer/dashboard"
        element={
          <PrivateRoute>
            <RoleRoute role="buyer">
              <BuyerDashboard />
            </RoleRoute>
          </PrivateRoute>
        }
      />

      <Route
        path="/buyer/wishlist"
        element={
          <PrivateRoute>
            <RoleRoute role="buyer">
              <BuyerWishlist />
            </RoleRoute>
          </PrivateRoute>
        }
      />

      <Route
        path="/buyer/orders"
        element={
          <PrivateRoute>
            <RoleRoute role="buyer">
              <BuyerOrders />
            </RoleRoute>
          </PrivateRoute>
        }
      />

      <Route
        path="/buyer/profile"
        element={
          <PrivateRoute>
            <RoleRoute role="buyer">
              <BuyerProfile />
            </RoleRoute>
          </PrivateRoute>
        }
      />

      {/* =========================
          Admin Routes
      ========================= */}

      <Route
        path="/admin/dashboard"
        element={
          <PrivateRoute>
            <RoleRoute role="admin">
              <AdminDashboard />
            </RoleRoute>
          </PrivateRoute>
        }
      />

      <Route
        path="/admin/users"
        element={
          <PrivateRoute>
            <RoleRoute role="admin">
              <AdminUsers />
            </RoleRoute>
          </PrivateRoute>
        }
      />

      <Route
        path="/admin/products"
        element={
          <PrivateRoute>
            <RoleRoute role="admin">
              <AdminProducts />
            </RoleRoute>
          </PrivateRoute>
        }
      />

      <Route
        path="/admin/reports"
        element={
          <PrivateRoute>
            <RoleRoute role="admin">
              <AdminReports />
            </RoleRoute>
          </PrivateRoute>
        }
      />

      {/* =========================
          404
      ========================= */}

      <Route
        path="*"
        element={<NotFound />}
      />
    </Routes>
  );
};

export default AppRoutes;