import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <h1 className="text-8xl font-bold text-green-600">
        404
      </h1>

      <p className="text-2xl mt-4 text-gray-700">
        Page Not Found
      </p>

      <Link
        to="/"
        className="mt-6 bg-green-600 text-white px-6 py-3 rounded-xl"
      >
        Back To Home
      </Link>
    </div>
  );
};

export default NotFound;