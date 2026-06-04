import {
  useEffect,
  useState,
} from "react";

import Navbar from "../../components/layout/Navbar";
import DashboardSidebar from "../../components/dashboard/DashboardSidebar";
import StatsCard from "../../components/dashboard/StatsCard";
import ProductTable from "../../components/dashboard/ProductTable";

import {
  getFarmerDashboard,
  getMyProducts,
} from "../../services/userService";

const Dashboard = () => {
  const [stats, setStats] =
    useState(null);

  const [products, setProducts] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const loadData =
      async () => {
        try {
          const dashboard =
            await getFarmerDashboard();

          const myProducts =
            await getMyProducts();

          setStats(dashboard);

          setProducts(
            myProducts.products || []
          );
        } catch (error) {
          console.log(error);
        } finally {
          setLoading(false);
        }
      };

    loadData();
  }, []);

  return (
    <>
      <Navbar />

      <div className="bg-slate-50 min-h-screen">
        <div className="container-custom py-10">

          <div className="grid lg:grid-cols-4 gap-8">

            {/* Sidebar */}

            <DashboardSidebar />

            {/* Main Content */}

            <div className="lg:col-span-3">

              {/* Header */}

              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">

                <div>
                  <h1 className="text-4xl font-bold">
                    Farmer Dashboard 🌾
                  </h1>

                  <p className="text-gray-500 mt-2">
                    Manage products, orders and revenue.
                  </p>
                </div>

                <button
                  className="mt-4 md:mt-0 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl transition"
                >
                  + Add Product
                </button>

              </div>

              {/* Stats */}

              <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

                <StatsCard
                  title="Products"
                  value={
                    stats?.totalProducts || 0
                  }
                />

                <StatsCard
                  title="Views"
                  value={
                    stats?.totalViews || 0
                  }
                />

                <StatsCard
                  title="Revenue"
                  value={`₹${
                    stats?.totalRevenue || 0
                  }`}
                />

                <StatsCard
                  title="Orders"
                  value={
                    stats?.totalOrders || 0
                  }
                />

              </div>

              {/* Recent Products */}

              <div className="bg-white rounded-2xl p-6 mt-10 card-shadow">

                <div className="flex items-center justify-between mb-6">

                  <h2 className="text-2xl font-bold">
                    My Products
                  </h2>

                  <span className="text-gray-500">
                    {products.length} Products
                  </span>

                </div>

                {loading ? (
                  <div className="text-center py-12">
                    Loading Products...
                  </div>
                ) : products.length === 0 ? (
                  <div className="text-center py-16">

                    <div className="text-7xl mb-4">
                      🌱
                    </div>

                    <h3 className="text-2xl font-semibold">
                      No Products Added
                    </h3>

                    <p className="text-gray-500 mt-3">
                      Start selling your products by
                      adding your first product.
                    </p>

                  </div>
                ) : (
                  <ProductTable
                    products={products}
                    onDelete={(id) =>
                      console.log(id)
                    }
                  />
                )}

              </div>

              {/* Quick Actions */}

              <div className="grid md:grid-cols-3 gap-6 mt-10">

                <div className="bg-white p-6 rounded-2xl card-shadow">

                  <h3 className="text-xl font-semibold">
                    Add Product
                  </h3>

                  <p className="text-gray-500 mt-2">
                    Upload new crops and products.
                  </p>

                </div>

                <div className="bg-white p-6 rounded-2xl card-shadow">

                  <h3 className="text-xl font-semibold">
                    Manage Orders
                  </h3>

                  <p className="text-gray-500 mt-2">
                    Track buyer requests and sales.
                  </p>

                </div>

                <div className="bg-white p-6 rounded-2xl card-shadow">

                  <h3 className="text-xl font-semibold">
                    Revenue Analytics
                  </h3>

                  <p className="text-gray-500 mt-2">
                    Monitor your earnings and growth.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>
      </div>
    </>
  );
};

export default Dashboard;