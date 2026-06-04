import { Link } from "react-router-dom";

import heroFarmer from "../../assets/images/hero/hero-farmer.jpg";

const Hero = () => {
  return (
    <section className="bg-green-50">
      <div className="container-custom min-h-[89vh] grid lg:grid-cols-2 gap-10 items-center py-12">
        <div>
          <span className="inline-block px-4 py-2 rounded-full bg-green-100 text-green-700 font-medium">
            Farm To Market Platform
          </span>

          <h1 className="text-5xl md:text-6xl font-bold mt-6 leading-tight">
            Fresh Produce
            <span className="text-green-600">
              {" "}Direct From Farmers
            </span>
          </h1>

          <p className="mt-6 text-gray-600 text-lg">
            Buy fresh vegetables, fruits,
            grains and agricultural products
            directly from verified farmers.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <Link
              to="/marketplace"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl"
            >
              Explore Marketplace
            </Link>

            <Link
              to="/register"
              className="border border-green-600 text-green-600 px-8 py-4 rounded-xl"
            >
              Join Now
            </Link>
          </div>
        </div>

        <div>
          <img
            src={heroFarmer}
            alt="Farmer"
            className="w-full rounded-3xl shadow-2xl object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;