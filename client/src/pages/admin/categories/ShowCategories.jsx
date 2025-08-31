import React, { useEffect, useState } from "react";
import { useCategories } from "../../../context/CategoriesContext";
import { Search, Edit, Trash2, ImageOff } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import DeleteModel from "../../../components/adminComponent/DeleteModel";
import axios from "axios";

const DELETECATEGORIESAPI = import.meta.env.VITE_DELETE_CATEGORIES_API;

const ShowCategories = () => {
  const location = useLocation();
  const [showDeleteModel, setShowDeleteModel] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const navigate = useNavigate();
  const { fetchCategories } = useCategories();
  const [categories, setCategories] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 3; 

  const [searchTerm, setSearchTerm] = useState("");

  const VITE_GET_CATEGORIES_BY_LIMIT_API = import.meta.env.VITE_GET_CATEGORIES_BY_LIMIT_API;

  useEffect(() => {
    if (location.state?.updated) {
      // Refetch your category list here
      fetchCategories();
    }
  }, [location]);

  const getCategories = async (page = 1) => {
    try {
      const { data } = await axios.get(`${VITE_GET_CATEGORIES_BY_LIMIT_API}?page=${page}`);
      setCategories(data.products);
      setCurrentPage(data.currentPage);
      setTotalPages(data.totalPages);
    } catch (error) {
      console.log("Error Fetching Products", error);
    }
  };

  useEffect(() => {
    getCategories(currentPage);
  }, [currentPage]);

  // Filter categories based on search term
  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async () => {
    try {
      await axios.delete(`${DELETECATEGORIESAPI}/${deleteId}`);
      setShowDeleteModel(false);
      fetchCategories();
    } catch (error) {
      console.log("Category is not deleted ...!", error);
    }
  };

  const handleEdit = (id) => {
    navigate(`/admin/updatecategories/${id}`);
  };

  return (
    <div className="max-w-7xl mx-auto py-2">
      <div className="bg-white shadow-lg border border-gray-400 p-6 mb-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Categories Overview
          </h2>
          <div className="relative w-80">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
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
              className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-4 py-2 rounded transition-all duration-200"
              onClick={() => navigate("/admin/addcategories")}
            >
              + Add Category
            </button>
          </div>
        </div>

        {filteredCategories.length === 0 ? (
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
                    Index
                  </th>
                  <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    #ID
                  </th>
                  <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Image
                  </th>
                  <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredCategories.map((category, index) => (
                  <tr
    key={category.id}
    className={`transition-all duration-200 ${
      index % 2 === 0 ? "bg-white" : "bg-gray-50"
    } hover:bg-blue-50`}
  >
    {/* Index Number */}
    <td className="py-3 px-4 text-sm font-medium text-gray-700">
      {(currentPage - 1) * itemsPerPage + index + 1}
    </td>

                    {/* Category ID */}
                    <td className="py-3 px-4 text-sm text-gray-600">
                      #{category.id}
                    </td>

                    {/* Category Image */}
                    <td className="py-3 px-4">
                      {category.image ? (
                        <img
                          src={`../../../../public/uploads/categoriesImage/${category.image}`}
                          alt={category.name}
                          className="w-16 h-14 rounded object-cover border border-gray-200"
                          onError={(e) => {
                            e.target.src =
                              "https://via.placeholder.com/48?text=Image";
                          }}
                        />
                      ) : (
                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                          <ImageOff className="w-6 h-6 text-gray-400" />
                        </div>
                      )}
                    </td>

                    {/* Category Name */}
                    <td className="py-3 px-4 text-sm font-semibold text-gray-800">
                      {category.name}
                    </td>

                    {/* Category Status */}
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 ${
                          category.status === "active"
                            ? "bg-green-100 text-green-700 hover:bg-green-200"
                            : "bg-red-100 text-red-700 hover:bg-red-200"
                        }`}
                      >
                        {category.status.charAt(0).toUpperCase() +
                          category.status.slice(1)}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4">
                      <div className="flex gap-2 space-x-2">
                        <button
                          onClick={() => handleEdit(category.id)}
                          className=" text-amber-600 hover:text-amber-800 rounded-full hover:bg-amber-100 transition-all duration-200"
                          title="Edit"
                        >
                          <Edit className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => {
                            setDeleteId(category.id);
                            setShowDeleteModel(true);
                          }}
                          className=" text-red-600 hover:text-red-800 rounded-full hover:bg-red-100 transition-all duration-200"
                          title="Delete"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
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
        title="Delete Category"
        message="Are you sure you want to delete this category?"
        isOpen={showDeleteModel}
        onCancel={() => setShowDeleteModel(false)}
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default ShowCategories;
