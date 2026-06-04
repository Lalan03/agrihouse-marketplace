import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import Hero from "../components/homes/Hero";
import Categories from "../components/homes/Categories";
import FeaturedProducts from "../components/homes/FeaturedProducts";
import HowItWorks from "../components/homes/HowItWorks";
import Testimonials from "../components/homes/Testimonials";

const Home = () => {
  return (
    <>
      <Navbar />

      <Hero />

      <Categories />

      <FeaturedProducts />

      <HowItWorks />

      <Testimonials />

      <Footer />
    </>
  );
};

export default Home;