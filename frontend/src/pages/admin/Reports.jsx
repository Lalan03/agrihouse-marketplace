import Navbar from "../../components/layout/Navbar";

const Reports = () => {
  return (
    <>
      <Navbar />

      <div className="bg-slate-50 min-h-screen">
        <div className="container-custom py-10">

          {/* Header */}

          <div className="mb-10">
            <h1 className="text-4xl font-bold">
              Reports & Analytics 📊
            </h1>

            <p className="text-gray-500 mt-2">
              Monitor marketplace growth, users, products and revenue.
            </p>
          </div>

          {/* Summary Cards */}

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

            <div className="bg-white p-6 rounded-2xl card-shadow">
              <h3 className="text-gray-500">
                Total Revenue
              </h3>

              <p className="text-4xl font-bold text-green-600 mt-3">
                ₹0
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl card-shadow">
              <h3 className="text-gray-500">
                Total Products
              </h3>

              <p className="text-4xl font-bold text-blue-600 mt-3">
                0
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl card-shadow">
              <h3 className="text-gray-500">
                Active Farmers
              </h3>

              <p className="text-4xl font-bold text-orange-500 mt-3">
                0
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl card-shadow">
              <h3 className="text-gray-500">
                Total Buyers
              </h3>

              <p className="text-4xl font-bold text-purple-600 mt-3">
                0
              </p>
            </div>

          </div>

          {/* Analytics Sections */}

          <div className="grid lg:grid-cols-2 gap-8">

            <div className="bg-white rounded-2xl p-8 card-shadow">
              <h2 className="text-2xl font-semibold mb-4">
                Product Analytics
              </h2>

              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-xl">
                <p className="text-gray-500">
                  Product sales chart will appear here
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 card-shadow">
              <h2 className="text-2xl font-semibold mb-4">
                User Growth
              </h2>

              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-xl">
                <p className="text-gray-500">
                  User growth chart will appear here
                </p>
              </div>
            </div>

          </div>

          {/* Marketplace Overview */}

          <div className="bg-white rounded-2xl p-8 card-shadow mt-10">

            <h2 className="text-2xl font-semibold mb-6">
              Marketplace Overview
            </h2>

            <div className="grid md:grid-cols-3 gap-6">

              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="font-semibold">
                  Marketplace Status
                </h3>

                <p className="text-green-600 mt-2">
                  Operational
                </p>
              </div>

              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="font-semibold">
                  Farmer Activity
                </h3>

                <p className="text-blue-600 mt-2">
                  Active Listings
                </p>
              </div>

              <div className="bg-orange-50 p-6 rounded-xl">
                <h3 className="font-semibold">
                  Buyer Activity
                </h3>

                <p className="text-orange-600 mt-2">
                  Product Browsing
                </p>
              </div>

            </div>

          </div>

          {/* Report Table */}

          <div className="bg-white rounded-2xl p-8 card-shadow mt-10">

            <h2 className="text-2xl font-semibold mb-6">
              Monthly Reports
            </h2>

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead>
                  <tr className="border-b">

                    <th className="text-left py-4">
                      Month
                    </th>

                    <th className="text-left py-4">
                      Revenue
                    </th>

                    <th className="text-left py-4">
                      Products
                    </th>

                    <th className="text-left py-4">
                      Farmers
                    </th>

                    <th className="text-left py-4">
                      Buyers
                    </th>

                  </tr>
                </thead>

                <tbody>

                  <tr>
                    <td className="py-4">
                      June 2026
                    </td>

                    <td className="py-4">
                      ₹0
                    </td>

                    <td className="py-4">
                      0
                    </td>

                    <td className="py-4">
                      0
                    </td>

                    <td className="py-4">
                      0
                    </td>
                  </tr>

                </tbody>

              </table>

            </div>

          </div>

        </div>
      </div>
    </>
  );
};

export default Reports;