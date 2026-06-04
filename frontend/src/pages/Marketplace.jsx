import {
  useEffect,
  useState,
} from "react";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import SearchBar from "../components/marketplace/SearchBar";
import ProductFilter from "../components/marketplace/ProductFilter";
import ProductGrid from "../components/marketplace/ProductGrid";

import Loader from "../components/common/Loader";

import Pagination from "../components/common/Pagination";

import {
  getProducts,
} from "../services/productService";

const Marketplace = () => {
  const [products, setProducts] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("");

  const [page, setPage] =
    useState(1);

  const [totalPages, setTotalPages] =
    useState(1);

  const fetchProducts =
    async () => {
      try {
        setLoading(true);

        const data =
          await getProducts({
            page,
            limit: 8,
            search,
            category,
          });

        setProducts(
          data.products
        );

        setTotalPages(
          data.totalPages
        );
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    fetchProducts();
  }, [
    page,
    search,
    category,
  ]);

  return (
    <>
      <Navbar />

      <section className="section-padding">
        <div className="container-custom">
          <h1 className="text-5xl font-bold text-center mb-12">
            Marketplace
          </h1>

          <div className="grid md:grid-cols-2 gap-5 mb-10">
            <SearchBar
              search={search}
              setSearch={
                setSearch
              }
            />

            <ProductFilter
              category={
                category
              }
              setCategory={
                setCategory
              }
            />
          </div>

          {loading ? (
            <Loader />
          ) : (
            <>
              <ProductGrid
                products={
                  products
                }
              />

              <Pagination
                page={page}
                totalPages={
                  totalPages
                }
                setPage={
                  setPage
                }
              />
            </>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Marketplace;