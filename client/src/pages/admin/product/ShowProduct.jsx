import axios from "axios";
import React, { useEffect, useState } from "react";
import { Search, Edit, Trash2, ImageOff } from "lucide-react";
import { useNavigate } from "react-router-dom"; // ✅ Added for navigation
import DeleteModel from "../../../components/adminComponent/DeleteModel";

const GETPRODUCTAPI = import.meta.env.VITE_GET_PRODUCTSBYLIMITE_API;
const DELETEPRODUCTAPI = import.meta.env.VITE_DELETE_PRODUCTS_API;

const ShowProduct = () => {
  const [product, setProduct] = useState([]);
  const navigate = useNavigate(); // ✅ Initialize navigate
  const [searchTerm, setSearchTerm] = useState("");
  const [showDeleteModel, setShowDeleteModel] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const getProducts = async (page = 1) => {
    try {
      const { data } = await axios.get(`${GETPRODUCTAPI}?page=${page}`);
      setProduct(data.products);
      setCurrentPage(data.currentPage);
      setTotalPages(data.totalPages);
    } catch (error) {
      console.log("Error Fetching Products", error);
    }
  };

  useEffect(() => {
    getProducts(currentPage);
  }, [currentPage]);

  const filterProduct = product.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteProduct = async () => {
    try {
      await axios.delete(`${DELETEPRODUCTAPI}/${deleteId}`);
      setShowDeleteModel(false);
    } catch (error) {
      console.log("Product is not deleted....!", error);
    }
  };

  const handleEdit = (id) => {
    navigate(`/admin/updateproducts/${id}`);
  };

  return (
    <div className=" max-w-7xl mx-auto">
      <div className="bg-white shadow-lg border border-gray-300 p-6 ">
        <div className="flex justify-between items-center mb-4  ">
          <h2 className="text-2xl font-bold text-gray-900">
            Product Management
          </h2>
          <div className="relative w-80">
            <Search className="absolute right-3 top-1/2 cursor-pointer transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 text-sm font-semibold text-gray-500 bg-gray-200 py-2 italic border border-gray-300 focus:outline-none focus:ring-1 focus:ring-amber-500 disabled:bg-gray-300"
            />
          </div>
          <div>
            <button
              className="bg-amber-500 hover:bg-amber-600 cursor-pointer  text-white font-semibold px-4 py-2 rounded transition-all duration-200"
              onClick={() => navigate("/admin/addproducts")}
            >
              + Add Products
            </button>
          </div>
        </div>

        {filterProduct.length === 0 ? (
          <div className="text-center py-12">
            <ImageOff className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No categories found.</p>
            <p className="text-gray-400 mt-2">
              Try adjusting your search or add a new category.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 border-b-2 border-b-gray-300">
              <thead className="bg-gradient-to-r from-amber-100 to-orange-100">
                <tr>
                  <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Image
                  </th>
                  <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Stock
                  </th>
                  <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Description
                  </th>
                  <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filterProduct.map((product, index) => (
                  <tr
                    key={product.id}
                    className={`transition-all duration-200 ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    } hover:bg-blue-50`}
                  >
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                      #{product.id}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <img
                        className="h-12 w-12 rounded-lg object-cover border border-gray-200"
                        src={`/uploads/productsImage/${product.image}`}
                        alt={product.name}
                      />
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                      {product.name}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {product.category_id}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                      Rs.{product.price}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                      {product.stock} units
                    </td>
                    <td
                      className="px-4 py-3 text-sm text-gray-500 max-w-xs truncate"
                      title={product.description}
                    >
                      {product.description}
                    </td>
                    <td className="py-4 px-2 flex">
                      <button
                        onClick={() => handleEdit(product.id)}
                        className=" py-2 text-amber-600 hover:text-amber-800 px-2 rounded-full hover:bg-amber-100 transition-all duration-200"
                        title="Edit"
                      >
                        <Edit className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => {
                          setDeleteId(product.id);
                          setShowDeleteModel(true);
                        }}
                        className="py-2 text-red-600 hover:text-red-800 rounded-full px-2 hover:bg-red-100 transition-all duration-200"
                        title="Delete"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex items-center justify-center py-1 mt-3 space-x-2 bg-gray-200">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className={`flex items-center px-4 py-2  duration-200 
      ${
        currentPage === 1
          ? " text-gray-400 cursor-not-allowed border-gray-300"
          : " text-amber-600 border-amber-400 cursor-pointer"
      }`}
              >
                ⬅
              </button>

              <span className="px-4 py-2 text-sm font-semibold text-gray-700 ">
                Page {currentPage} of {totalPages}
              </span>

              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                disabled={currentPage === totalPages}
                className={`flex items-center px-4   py-2
      ${
        currentPage === totalPages
          ? "bg-gray-200 text-gray-400 cursor-not-allowed border-gray-300"
          : " text-amber-600  cursor-pointer border-amber-400"
      }`}
              >
                ➡
              </button>
            </div>
          </div>
        )}
      </div>
      <DeleteModel
        title="product dleted....!"
        message="Are you sure you want to delete this product?"
        isOpen={showDeleteModel}
        onCancel={() => setShowDeleteModel(false)}
        onConfirm={handleDeleteProduct}
      />
    </div>
  );
};

export default ShowProduct;
