import {
  Link,
  useLocation,
} from "react-router-dom";

const DashboardSidebar = () => {
  const { pathname } =
    useLocation();

  const menus = [
    {
      title: "Dashboard",
      path:
        "/farmer/dashboard",
    },
    {
      title: "Add Product",
      path:
        "/farmer/add-product",
    },
    {
      title: "Orders",
      path:
        "/farmer/orders",
    },
    {
      title: "Profile",
      path:
        "/farmer/profile",
    },
  ];

  return (
    <div className="bg-white p-6 rounded-2xl card-shadow">
      <h2 className="text-2xl font-bold mb-6">
        Farmer Panel
      </h2>

      <div className="space-y-3">
        {menus.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`block p-3 rounded-xl ${
              pathname ===
              item.path
                ? "bg-green-600 text-white"
                : "bg-gray-100"
            }`}
          >
            {item.title}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default DashboardSidebar;