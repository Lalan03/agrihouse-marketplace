import {
  useEffect,
  useState,
} from "react";

import Navbar from "../../components/layout/Navbar";

import {
  getUsers,
  deleteUser,
} from "../../services/adminService";

const Users = () => {
  const [users, setUsers] =
    useState([]);

  const loadUsers =
    async () => {
      try {
        const data =
          await getUsers();

        setUsers(
          data.users || []
        );
      } catch (error) {
        console.log(error);
      }
    };

  const handleDelete =
    async (id) => {
      const confirmDelete =
        window.confirm(
          "Delete this user?"
        );

      if (!confirmDelete)
        return;

      try {
        await deleteUser(id);

        setUsers(
          users.filter(
            (user) =>
              user._id !== id
          )
        );
      } catch (error) {
        console.log(error);
      }
    };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <>
      <Navbar />

      <div className="bg-slate-50 min-h-screen">
        <div className="container-custom py-10">

          <div className="mb-10">
            <h1 className="text-4xl font-bold">
              User Management 👥
            </h1>

            <p className="text-gray-500 mt-2">
              Manage all farmers and buyers.
            </p>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden card-shadow">

            <div className="p-6 border-b">
              <h2 className="text-2xl font-bold">
                Registered Users
              </h2>
            </div>

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead>
                  <tr className="bg-gray-100">

                    <th className="p-4 text-left">
                      Name
                    </th>

                    <th className="p-4 text-left">
                      Email
                    </th>

                    <th className="p-4 text-left">
                      Role
                    </th>

                    <th className="p-4 text-left">
                      Phone
                    </th>

                    <th className="p-4 text-center">
                      Action
                    </th>

                  </tr>
                </thead>

                <tbody>

                  {users.map(
                    (user) => (
                      <tr
                        key={
                          user._id
                        }
                        className="border-b hover:bg-gray-50"
                      >
                        <td className="p-4 font-medium">
                          {user.name}
                        </td>

                        <td className="p-4">
                          {user.email}
                        </td>

                        <td className="p-4 capitalize">
                          {user.role}
                        </td>

                        <td className="p-4">
                          {user.phone ||
                            "N/A"}
                        </td>

                        <td className="p-4 text-center">
                          <button
                            onClick={() =>
                              handleDelete(
                                user._id
                              )
                            }
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    )
                  )}

                </tbody>

              </table>

            </div>

          </div>

        </div>
      </div>
    </>
  );
};

export default Users;