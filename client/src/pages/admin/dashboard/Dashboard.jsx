import React, { useState } from "react";
import { useCategories } from "../../../context/CategoriesContext";
import { useProducts } from "../../../context/ProductContext";

const Dashboard = () => {
  const { categories } = useCategories();
  const { products } = useProducts();

  const [showCategories, setShowCategories] = useState(false);
  const [showProducts, setShowProducts] = useState(false);

  const handleCategoriesClick = () => {
    setShowCategories((prev) => !prev);
    setShowProducts(false); // close products if open
  };

  const handleProductsClick = () => {
    setShowProducts((prev) => !prev);
    setShowCategories(false); // close categories if open
  };

  return (
    <div className="p-4">
      <div className="flex flex-col lg:flex-row gap-4 pb-2">
        {/* Total Categories Box */}
        <div
          onClick={handleCategoriesClick}
          className={`flex-1 rounded shadow p-4 flex flex-col items-center justify-center hover:bg-gray-200 hover:shadow-md transition cursor-pointer ${showCategories ? "bg-gray-300 border border-gray-400" : "bg-white"}`}
        >
          <h2 className="text-lg font-semibold text-gray-600 mb-2">
            Total Categories
          </h2>
          <p className="text-4xl font-bold text-orange-500">
            {categories?.length ?? 0}
          </p>
        </div>

        {/* Total Products Box */}
        <div
          onClick={handleProductsClick}
          className={`flex-1 rounded shadow p-4 flex flex-col items-center justify-center hover:bg-gray-200 hover:shadow-md transition cursor-pointer ${showProducts ? "bg-gray-300 border border-gray-400" : "bg-white"}`}
        >
          <h2 className="text-lg font-semibold text-gray-600 mb-2">
            Total Products
          </h2>
          <p className="text-4xl font-bold text-orange-500">
            {products?.length ?? 0}
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-4">
        {/* Categories List Box */}
        {showCategories && (
          <div className="flex-1 bg-white rounded-lg shadow p-6 hover:shadow-md transition">
            <h2 className="text-2xl font-bold text-orange-600 border-b-2 pb-2 inline-block mb-4 just border-amber-600 text-center">
              Category Names
            </h2>
            <div className="max-h-64 overflow-y-auto">
              {categories?.length > 0 ? (
                <ul className="list-disc list-inside space-y-1">
                  {categories.map((category) => (
                    <li key={category.id} className="text-gray-500 px-5 border-b-2 border-t-2 border-gray-200 py-2 font-bold ">
                      {category.name}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500 text-center">
                  No categories available.
                </p>
              )}
            </div>
          </div>
        )}

        {/* Products List Box */}
        {showProducts && (
          <div className="flex-1 bg-white rounded-lg shadow p-6 hover:shadow-md transition">
            <h2 className="text-2xl font-bold text-orange-600 border-b-2 pb-2 inline-block mb-4 just border-amber-600 text-center">
              Product Names
            </h2>
            <div className="max-h-64 overflow-y-auto">
              {products?.length > 0 ? (
                <ul className="list-disc list-inside space-y-1">
                  {products.map((product) => (
                    <li key={product.id} className="text-gray-500 px-5 border-b-2 border-t-2 border-gray-200 py-2 font-bold ">
                      {product.name}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500 text-center">
                  No products available.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
