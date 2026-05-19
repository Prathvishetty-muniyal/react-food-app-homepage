import React from "react";
import { useQuery } from "@apollo/client/react";
import { GET_PRODUCTS } from "../../graphql/queries/getCategory";
import { Link } from "react-router-dom";

/* ---------------- TYPES ---------------- */

type Product = {
  id: string;
  name: string;
  sku: string;
  image?: {
    url: string;
  };
  price_range?: {
    minimum_price?: {
      final_price?: {
        value: number;
        currency: string;
      };
    };
  };
};

type ProductsResponse = {
  products: {
    items: Product[];
  };
};

/* ---------------- COMPONENT ---------------- */

function Section3() {
  const { data, loading, error } = useQuery<ProductsResponse>(
    GET_PRODUCTS,
    {
      variables: {
        pageSize: 8,
        currentPage: 1,
      },
      fetchPolicy: "network-only",
    }
  );
console.log("🔵 Loading:", loading);
console.log("🟢 Data:", data);
console.log("🔴 Error:", error);
  const products: Product[] = data?.products?.items || [];

  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto px-4">

        {/* TITLE */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold uppercase">
            OUR CRAZY BURGERS
          </h2>
          <p className="text-gray-500 mt-3">
            GraphQL powered product listing
          </p>
        </div>

        {/* LOADING */}
        {loading && (
          <p className="text-center text-lg font-medium">
            Loading products...
          </p>
        )}

        {/* ERROR (SAFE UI) */}
        {error && (
          <p className="text-center text-red-500 mb-4">
            Products temporarily unavailable
          </p>
        )}

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {products.map((item: Product) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
            >
              <img
                src={item.image?.url}
                alt={item.name}
                className="w-full h-40 object-cover"
              />

              <div className="p-4">
                <h3 className="font-semibold">{item.name}</h3>

                <p className="text-sm text-gray-500">
                  SKU: {item.sku}
                </p>

                <div className="mt-2 text-red-500 font-bold">
                  {item.price_range?.minimum_price?.final_price?.currency}{" "}
                  {item.price_range?.minimum_price?.final_price?.value}
                </div>

                <button className="mt-4 w-full bg-red-500 text-white py-2 rounded hover:bg-red-600">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* EMPTY STATE */}
        {!loading && products.length === 0 && (
          <p className="text-center text-gray-500 mt-6">
            No products found
          </p>
        )}

        {/* ADS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">

          <div className="bg-red-500 text-white p-6 rounded-xl">
            <h4>GET YOUR FREE</h4>
            <h5 className="text-2xl font-bold">CHEESE FRIES</h5>
            <Link to="/" className="underline mt-2 inline-block">
              Learn More
            </Link>
          </div>

          <div className="bg-yellow-500 text-white p-6 rounded-xl">
            <h4>GET YOUR FREE</h4>
            <h5 className="text-2xl font-bold">CHEESE FRIES</h5>
            <Link to="/" className="underline mt-2 inline-block">
              Learn More
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Section3;