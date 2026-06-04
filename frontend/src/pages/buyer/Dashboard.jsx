import Navbar from "../../components/layout/Navbar";
import useAuth from "../../hooks/useAuth";

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <>
      <Navbar />

      <div className="bg-slate-50 min-h-screen">
        <div className="container-custom py-10">

          {/* Header */}

          <div className="mb-10">
            <h1 className="text-4xl font-bold text-gray-900">
              Welcome Back, {user?.name} 👋
            </h1>

            <p className="text-gray-500 mt-2">
              Manage your orders, wishlist and account.
            </p>
          </div>

          {/* Stats */}

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

            <div className="bg-white p-6 rounded-2xl card-shadow">
              <h3 className="text-gray-500">
                Wishlist Items
              </h3>

              <p className="text-4xl font-bold mt-3 text-green-600">
                0
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl card-shadow">
              <h3 className="text-gray-500">
                Total Orders
              </h3>

              <p className="text-4xl font-bold mt-3 text-blue-600">
                0
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl card-shadow">
              <h3 className="text-gray-500">
                Pending Deliveries
              </h3>

              <p className="text-4xl font-bold mt-3 text-orange-500">
                0
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl card-shadow">
              <h3 className="text-gray-500">
                Saved Farmers
              </h3>

              <p className="text-4xl font-bold mt-3 text-purple-600">
                0
              </p>
            </div>

          </div>

          {/* Profile + Orders */}

          <div className="grid lg:grid-cols-3 gap-6 mt-10">

            {/* Profile Card */}

            <div className="bg-white rounded-2xl p-6 card-shadow">
              <h2 className="text-2xl font-bold mb-6">
                Account Details
              </h2>

              <div className="space-y-4">

                <div>
                  <p className="text-gray-500">
                    Full Name
                  </p>

                  <p className="font-semibold">
                    {user?.name}
                  </p>
                </div>

                <div>
                  <p className="text-gray-500">
                    Email
                  </p>

                  <p className="font-semibold">
                    {user?.email}
                  </p>
                </div>

                <div>
                  <p className="text-gray-500">
                    Role
                  </p>

                  <p className="font-semibold capitalize">
                    {user?.role}
                  </p>
                </div>

              </div>
            </div>

            {/* Recent Orders */}

            <div className="lg:col-span-2 bg-white rounded-2xl p-6 card-shadow">

              <h2 className="text-2xl font-bold mb-6">
                Recent Orders
              </h2>

              <div className="overflow-x-auto">

                <table className="w-full">

                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3">
                        Product
                      </th>

                      <th className="text-left py-3">
                        Farmer
                      </th>

                      <th className="text-left py-3">
                        Status
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td
                        colSpan="3"
                        className="py-8 text-center text-gray-500"
                      >
                        No orders yet
                      </td>
                    </tr>
                  </tbody>

                </table>

              </div>

            </div>

          </div>

          {/* Recommended Products */}

          <div className="mt-10 bg-white rounded-2xl p-6 card-shadow">

            <h2 className="text-2xl font-bold mb-6">
              Recommended Products
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="border rounded-xl overflow-hidden"
                >
                  <div className="h-40 bg-gray-100"></div>

                  <div className="p-4">
                    <h3 className="font-semibold">
                      Product Name
                    </h3>

                    <p className="text-green-600 font-bold mt-2">
                      ₹100 / Kg
                    </p>

                    <button className="w-full mt-4 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition">
                      View Details
                    </button>
                  </div>
                </div>
              ))}

            </div>

          </div>

        </div>
      </div>
    </>
  );
};

export default Dashboard;