import React, { useState } from "react";
import axios from "axios";
import { Loader2, ImageOff } from "lucide-react";
import { useCategories } from "../../../context/CategoriesContext";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

const ADDCATEGORIESAPI = import.meta.env.VITE_ADD_CATEGORIES_API;

const AddCategories = () => {
  const { fetchCategories } = useCategories();
  const navigate = useNavigate();
  const [addCategories, setAddCategories] = useState({
    name: "",
    image: null,
  });

  const [error, setError] = useState("");
  const [previewImage, setPreviewImage] = useState(null);

  const handleAddCategories = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const categoriesData = new FormData();
      categoriesData.append("name", addCategories.name);
      categoriesData.append("image", addCategories.image);

      await axios.post(ADDCATEGORIESAPI, categoriesData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("✅ Category Added Successfully");
      setAddCategories({ name: "", image: null });
      setPreviewImage(null);
      fetchCategories();
      navigate("/admin/categories");
    } catch (error) {
      console.error("Error adding category:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image" && files[0]) {
      setAddCategories((prev) => ({ ...prev, image: files[0] }));
      setPreviewImage(URL.createObjectURL(files[0]));
    } else {
      setAddCategories((prev) => ({ ...prev, [name]: value }));
    }
  };

  return (
    <div className="pt-6 ">
      <div className="bg-white shadow-md border border-gray-100 p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b-4 pb-2 border-amber-500 inline-block">
          Add New Category
        </h2>
        <form onSubmit={handleAddCategories} className="space-y-6">
          {/* Category Name */}
          <div>
            <label className="block text-sm italic font-medium text-gray-600 mb-2">
              Category Name
            </label>
            <input
              type="text"
              name="name"
              value={addCategories.name}
              onChange={handleChange}
              required
              className="w-full px-3 text-sm font-semibold text-gray-500 bg-gray-200 py-2 italic border border-gray-300 focus:outline-none focus:ring-1 focus:ring-amber-500 disabled:bg-gray-300"
              placeholder="Enter category name"
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm italic font-medium text-gray-600 mb-2">
              Category Image (Optional)
            </label>
            <div className="flex items-center space-x-4">
              <input
                type="file"
                id="image"
                name="image"
                accept="image/*"
                onChange={handleChange}
                className="block w-full text-sm text-gray-500 file:mr-4 file:cursor-pointer file:py-3 file:px-7 file:rounded file:border-0 file:text-sm file:font-semibold italic file:bg-amber-100 file:text-amber-700 hover:file:bg-amber-200"
              />
              {previewImage ? (
                <img
                  src={previewImage}
                  alt="Preview"
                  className="w-6 h-6 object-cover rounded-lg border border-gray-200"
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
            className="w-full flex justify-center items-center space-x-2 py-2 px-4 rounded cursor-pointer font-semibold text-white bg-amber-500  hover:bg-amber-600 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 transition-all duration-200 shadow-lg"
          >
            <span className="text-lg ">Add Category</span>
          </button>
        </form>
      </div>

      {/* Toast Container */}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default AddCategories;
