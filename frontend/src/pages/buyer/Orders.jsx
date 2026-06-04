import Navbar from "../../components/layout/Navbar";

const Orders = () => {
  const orders = [];

  return (
    <>
      <Navbar />

      <div className="bg-slate-50 min-h-screen">
        <div className="container-custom py-10">

          {/* Header */}

          <div className="mb-8">
            <h1 className="text-4xl font-bold">
              My Orders
            </h1>

            <p className="text-gray-500 mt-2">
              Track and manage all your orders.
            </p>
          </div>

          {/* Stats */}

          <div className="grid md:grid-cols-3 gap-6 mb-8">

            <div className="bg-white p-6 rounded-2xl card-shadow">
              <h3 className="text-gray-500">
                Total Orders
              </h3>

              <p className="text-4xl font-bold mt-3 text-green-600">
                {orders.length}
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl card-shadow">
              <h3 className="text-gray-500">
                Delivered
              </h3>

              <p className="text-4xl font-bold mt-3 text-blue-600">
                0
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl card-shadow">
              <h3 className="text-gray-500">
                Pending
              </h3>

              <p className="text-4xl font-bold mt-3 text-orange-500">
                0
              </p>
            </div>

          </div>

          {/* Orders Table */}

          <div className="bg-white rounded-2xl p-6 card-shadow">

            <h2 className="text-2xl font-bold mb-6">
              Order History
            </h2>

            {orders.length === 0 ? (
              <div className="text-center py-20">

                <div className="text-7xl mb-4">
                  📦
                </div>

                <h3 className="text-2xl font-semibold">
                  No Orders Found
                </h3>

                <p className="text-gray-500 mt-3">
                  You have not placed any orders yet.
                </p>

              </div>
            ) : (
              <div className="overflow-x-auto">

                <table className="w-full">

                  <thead>
                    <tr className="border-b">

                      <th className="text-left py-4">
                        Product
                      </th>

                      <th className="text-left py-4">
                        Farmer
                      </th>

                      <th className="text-left py-4">
                        Quantity
                      </th>

                      <th className="text-left py-4">
                        Price
                      </th>

                      <th className="text-left py-4">
                        Status
                      </th>

                    </tr>
                  </thead>

                  <tbody>
                    {orders.map(
                      (order) => (
                        <tr
                          key={
                            order._id
                          }
                          className="border-b"
                        >
                          <td className="py-4">
                            {
                              order.productName
                            }
                          </td>

                          <td className="py-4">
                            {
                              order.farmer
                            }
                          </td>

                          <td className="py-4">
                            {
                              order.quantity
                            }
                          </td>

                          <td className="py-4">
                            ₹
                            {
                              order.price
                            }
                          </td>

                          <td className="py-4">
                            {
                              order.status
                            }
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>

                </table>

              </div>
            )}

          </div>

        </div>
      </div>
    </>
  );
};

export default Orders;