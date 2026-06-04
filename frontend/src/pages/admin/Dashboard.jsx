import {
  useEffect,
  useState,
} from "react";

import {
  Users,
  UserCheck,
  ShoppingBag,
  Leaf,
} from "lucide-react";

import Navbar from "../../components/layout/Navbar";
import StatsCard from "../../components/dashboard/StatsCard";

import {
  getAdminDashboard,
} from "../../services/adminService";

const Dashboard = () => {
  const [stats, setStats] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const loadData =
      async () => {
        try {
          const data =
            await getAdminDashboard();

          setStats(data);
        } catch (error) {
          console.log(error);
        } finally {
          setLoading(false);
        }
      };

    loadData();
  }, []);

  if (loading) {
    return (
      <>
        <Navbar />

        <div className="min-h-screen flex items-center justify-center">
          <h2 className="text-2xl font-semibold">
            Loading Dashboard...
          </h2>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="bg-slate-50 min-h-screen">

        <div className="container-custom py-10">

          {/* Header */}

          <div className="mb-10">
            <h1 className="text-4xl font-bold">
              Admin Dashboard
            </h1>

            <p className="text-gray-500 mt-2">
              Manage users, products and marketplace activities.
            </p>
          </div>

          {/* Stats */}

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">

            <StatsCard
              title="Users"
              value={
                stats?.totalUsers || 0
              }
              icon={<Users />}
            />

            <StatsCard
              title="Farmers"
              value={
                stats?.totalFarmers || 0
              }
              icon={<Leaf />}
            />

            <StatsCard
              title="Buyers"
              value={
                stats?.totalBuyers || 0
              }
              icon={<UserCheck />}
            />

            <StatsCard
              title="Products"
              value={
                stats?.totalProducts || 0
              }
              icon={<ShoppingBag />}
            />

            <StatsCard
              title="Active"
              value={
                stats?.activeProducts || 0
              }
              icon={<ShoppingBag />}
            />

          </div>

          {/* Overview */}

          <div className="grid lg:grid-cols-2 gap-8 mt-10">

            <div className="bg-white rounded-2xl p-6 card-shadow">

              <h2 className="text-2xl font-bold mb-6">
                Recent Users
              </h2>

              <div className="space-y-4">

                <div className="flex items-center justify-between border-b pb-3">
                  <span className="font-medium">
                    Farmers
                  </span>

                  <span className="text-green-600 font-bold">
                    {
                      stats?.totalFarmers
                    }
                  </span>
                </div>

                <div className="flex items-center justify-between border-b pb-3">
                  <span className="font-medium">
                    Buyers
                  </span>

                  <span className="text-blue-600 font-bold">
                    {
                      stats?.totalBuyers
                    }
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-medium">
                    Total Users
                  </span>

                  <span className="font-bold">
                    {
                      stats?.totalUsers
                    }
                  </span>
                </div>

              </div>

            </div>

            <div className="bg-white rounded-2xl p-6 card-shadow">

              <h2 className="text-2xl font-bold mb-6">
                Product Overview
              </h2>

              <div className="space-y-4">

                <div className="flex items-center justify-between border-b pb-3">
                  <span className="font-medium">
                    Total Products
                  </span>

                  <span className="text-green-600 font-bold">
                    {
                      stats?.totalProducts
                    }
                  </span>
                </div>

                <div className="flex items-center justify-between border-b pb-3">
                  <span className="font-medium">
                    Active Products
                  </span>

                  <span className="text-blue-600 font-bold">
                    {
                      stats?.activeProducts
                    }
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-medium">
                    Marketplace Status
                  </span>

                  <span className="text-green-600 font-semibold">
                    Running
                  </span>
                </div>

              </div>

            </div>

          </div>

          {/* System Overview */}

          <div className="bg-white rounded-2xl p-8 card-shadow mt-10">

            <h2 className="text-2xl font-bold mb-6">
              System Overview
            </h2>

            <div className="grid md:grid-cols-3 gap-6">

              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="font-semibold">
                  Marketplace Status
                </h3>

                <p className="text-green-600 mt-2 font-bold">
                  Operational
                </p>
              </div>

              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="font-semibold">
                  Registered Users
                </h3>

                <p className="text-blue-600 mt-2 font-bold text-xl">
                  {stats?.totalUsers || 0}
                </p>
              </div>

              <div className="bg-orange-50 p-6 rounded-xl">
                <h3 className="font-semibold">
                  Listed Products
                </h3>

                <p className="text-orange-600 mt-2 font-bold text-xl">
                  {stats?.totalProducts || 0}
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </>
  );
};

export default Dashboard;