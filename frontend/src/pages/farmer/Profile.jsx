import Navbar from "../../components/layout/Navbar";
import DashboardSidebar from "../../components/dashboard/DashboardSidebar";
import useAuth from "../../hooks/useAuth";

const Profile = () => {
  const { user } = useAuth();

  return (
    <>
      <Navbar />

      <div className="bg-slate-50 min-h-screen">
        <div className="container-custom py-10">

          <div className="grid lg:grid-cols-4 gap-8">

            <DashboardSidebar />

            <div className="lg:col-span-3">

              {/* Header */}

              <div className="mb-8">
                <h1 className="text-4xl font-bold">
                  Farmer Profile 👨‍🌾
                </h1>

                <p className="text-gray-500 mt-2">
                  Manage your account information.
                </p>
              </div>

              <div className="grid lg:grid-cols-3 gap-8">

                {/* Profile Card */}

                <div className="bg-white rounded-2xl p-8 card-shadow text-center">

                  <div className="w-28 h-28 mx-auto rounded-full bg-green-100 flex items-center justify-center text-4xl font-bold text-green-700">
                    {user?.name?.charAt(0)}
                  </div>

                  <h2 className="text-2xl font-bold mt-5">
                    {user?.name}
                  </h2>

                  <p className="text-gray-500 mt-2 capitalize">
                    {user?.role}
                  </p>

                </div>

                {/* Details */}

                <div className="lg:col-span-2 bg-white rounded-2xl p-8 card-shadow">

                  <h2 className="text-2xl font-bold mb-8">
                    Account Details
                  </h2>

                  <div className="grid md:grid-cols-2 gap-6">

                    <div>
                      <label className="block text-gray-500 mb-2">
                        Full Name
                      </label>

                      <div className="border rounded-xl p-4 bg-gray-50">
                        {user?.name || "N/A"}
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-500 mb-2">
                        Email
                      </label>

                      <div className="border rounded-xl p-4 bg-gray-50">
                        {user?.email || "N/A"}
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-500 mb-2">
                        Phone Number
                      </label>

                      <div className="border rounded-xl p-4 bg-gray-50">
                        {user?.phone || "Not Added"}
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-500 mb-2">
                        Role
                      </label>

                      <div className="border rounded-xl p-4 bg-gray-50 capitalize">
                        {user?.role || "Farmer"}
                      </div>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-gray-500 mb-2">
                        Address
                      </label>

                      <div className="border rounded-xl p-4 bg-gray-50 min-h-[80px]">
                        {user?.address || "No Address Added"}
                      </div>
                    </div>

                  </div>

                  <button className="mt-8 bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl transition">
                    Edit Profile
                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>
      </div>
    </>
  );
};

export default Profile;