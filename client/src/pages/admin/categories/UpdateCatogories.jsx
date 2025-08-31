import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Loader2, ImageOff } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useCategories } from "../../../context/CategoriesContext";

const UPDATECATEGORIESAPI = import.meta.env.VITE_UPDATE_CATEGORIES_API;
const GETSINGLECATEGORYAPI = import.meta.env.VITE_GET_SINGLE_CATEGORY_API;

const UpdateCategories = () => {
  const [updateCategories, setUpdateCategories] = useState({
    name: "",
    image: null,
  });
  const [existingImage, setExistingImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [error, setError] = useState("");
  const { fetchCategories } = useCategories();

  const { id } = useParams();
  const navigate = useNavigate();

  // Fetch existing category data when page loads
  const fetchCategory = async () => {
    try {
      const response = await axios.get(`${GETSINGLECATEGORYAPI}/${id}`);
      const { name, image } = response.data;
      setUpdateCategories({ name, image: null });
      setExistingImage(image);
    } catch (error) {
      console.error("Failed to fetch category:", error);
      setError("Failed to load category data");
    }
  };

  useEffect(() => {
    fetchCategory();
  }, [id]);

  const handleUpdateChange = (e) => {
    const { name, value } = e.target;
    setUpdateCategories((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUpdateFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const previewURL = URL.createObjectURL(file);
      setPreviewImage(previewURL);
      setUpdateCategories((prev) => ({
        ...prev,
        image: file,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", updateCategories.name);

    // Agar nayi image select hui hai to hi bheje
    if (updateCategories.image) {
      formData.append("image", updateCategories.image);
    }

    try {
      await axios.put(`${UPDATECATEGORIESAPI}/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      toast.success("Category updated successfully!");
      navigate("/admin/categories");
      fetchCategories();
    } catch (error) {
      console.error("Error updating category:", error);
      toast.error("Error updating category");
    }
  };

  return (
    <div className="pt-6">
      <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Update Category
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Category Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category Name
            </label>
            <input
              type="text"
              name="name"
              value={updateCategories.name}
              onChange={handleUpdateChange}
              className="w-full pl-3 pr-4 py-2 border border-gray-300 rounded-xl 
              focus:outline-none focus-visible:outline-none 
              focus:border-amber-500 focus:ring-2 focus:ring-amber-300 
              transition-all duration-200"
              placeholder="Enter category name"
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category Image (Optional)
            </label>
            <div className="flex items-center space-x-4">
              <input
                type="file"
                id="image"
                name="image"
                accept="image/*"
                onChange={handleUpdateFileChange}
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-amber-50 file:text-amber-700 hover:file:bg-amber-100"
              />

              {previewImage ? (
                <img
                  src={previewImage}
                  alt="Preview"
                  className="w-12 h-12 object-cover rounded-lg border border-gray-200"
                />
              ) : existingImage ? (
                <img
                  src={`/uploads/categoriesImage/${existingImage}`}
                  alt="Existing"
                  className="w-12 h-12 object-cover rounded-lg border border-gray-200"
                />
              ) : (
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <ImageOff className="w-6 h-6 text-gray-400" />
                </div>
              )}
            </div>
          </div>

          {/* Error Display */}
          {error && (
            <p className="text-sm text-red-600 bg-red-50 p-2 rounded-lg">
              {error}
            </p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full flex justify-center items-center space-x-2 py-2 px-4 rounded-xl font-semibold text-white bg-gradient-to-r from-amber-500 to-orange-600 hover:from-orange-600 hover:to-amber-500 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 transition-all duration-200 shadow-lg"
          >
            <span className="text-lg">🔄 Update Category</span>
          </button>
        </form>
      </div>

      {/* Toast Container */}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default UpdateCategories;
