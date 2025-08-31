import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const getProductsByCategory = import.meta.env.VITE_GET_PRODUCTS_BY_CATEGORY_API;

const ShowCategoryByProduct = () => {
  const { category_id } = useParams();
  const [products, setproducts] = useState([]);

  useEffect(() => {
    axios
      .get(`${getProductsByCategory}/${category_id}`)
      .then((res) => {
        setproducts(res.data);
      })
      .catch((err) => {
        console.error("Error fetching Product by category:", err);
      });
  }, [category_id]);

  return (
    <div>
      <div className="p-4">
        <h2 className="text-2xl font-bold mb-4 text-center text-gray-700">Product By Categorys</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => {
            return (
              <div
                key={product.id}
                className=" shadow-md  hover:shadow-lg transition-all duration-200"
              >
                <img
                  src={`/uploads/productsImage/${product.image}`}
                  alt={product.name}
                  className="w-full h-40 object-cover"
                />
                <h3 className="text-lg bg-gray-200 px-2 font-semibold text-gray-800 py-2">
                  {product.name}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ShowCategoryByProduct;
