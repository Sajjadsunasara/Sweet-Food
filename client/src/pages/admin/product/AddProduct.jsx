import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import { useCategories } from "../../../context/CategoriesContext";

const ADDPRODUCTAPI = import.meta.env.VITE_ADD_PRODUCTS_API;

const AddProduct = () => {
  const navigate = useNavigate();
  const { categories } = useCategories(); // ✅ useContext से categories ले रहे हैं

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    stock: "",
    description: "",
    category_id: "",
  });
  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, price, stock, category_id } = formData;

    if (!name || !price || !stock || !category_id || !image) {
      toast.error("All fields are required!");
      return;
    }

    const productData = new FormData();
    Object.keys(formData).forEach((key) => {
      productData.append(key, formData[key]);
    });
    productData.append("image", image);

    try {
      await axios.post(ADDPRODUCTAPI, productData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Product added successfully!");
      setTimeout(() => navigate("/admin/products"), 1500);
    } catch (err) {
      console.error(err);
      toast.error("Error adding product!");
    }
  };

  return (
    <div className="pt-6 ">
      <div className="bg-white shadow-md border border-gray-100 p-6">
        <Toaster position="top-right" />
        <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b-4 pb-2 border-amber-500 inline-block">
          Add New Product
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm italic font-medium text-gray-600 mb-2">
              Product Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 text-sm font-semibold text-gray-500 bg-gray-200 py-2 italic border border-gray-300 focus:outline-none focus:ring-1 focus:ring-amber-500 disabled:bg-gray-300"
              placeholder="Product name"
            />
          </div>

          <div>
            <label className="block text-sm italic font-medium text-gray-600 mb-2">
              Category
            </label>
            <select
              name="category_id"
              value={formData.category_id}
              onChange={handleChange}
              className="w-full px-3 text-sm font-semibold text-gray-500 bg-gray-200 py-2 italic border border-gray-300 focus:outline-none focus:ring-1 focus:ring-amber-500 disabled:bg-gray-300"
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm italic font-medium text-gray-600 mb-2">
              Price
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className="w-full px-3 text-sm font-semibold text-gray-500 bg-gray-200 py-2 italic border border-gray-300 focus:outline-none focus:ring-1 focus:ring-amber-500 disabled:bg-gray-300"
              placeholder="Price"
            />
          </div>

          <div>
            <label className="block text-sm italic font-medium text-gray-600 mb-2">
              Stock
            </label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              className="w-full px-3 text-sm font-semibold text-gray-500 bg-gray-200 py-2 italic border border-gray-300 focus:outline-none focus:ring-1 focus:ring-amber-500 disabled:bg-gray-300"
              placeholder="Stock quantity"
            />
          </div>

          <div>
            <label className="block text-sm italic font-medium text-gray-600 mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full px-3 text-sm font-semibold text-gray-500 bg-gray-200 py-2 italic border border-gray-300 focus:outline-none focus:ring-1 focus:ring-amber-500 disabled:bg-gray-300"
              placeholder="Description"
            ></textarea>
          </div>

          <div>
            <label className="block text-sm italic font-medium text-gray-600 mb-2">
              Product Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="block w-full text-sm text-gray-500 file:mr-4 file:cursor-pointer file:py-3 file:px-7 file:rounded file:border-0 file:text-sm file:font-semibold italic file:bg-amber-100 file:text-amber-700 hover:file:bg-amber-200"
            />
          </div>

          <button
            type="submit"
            className="w-full px-6 py-2 bg-amber-500 text-white rounded hover:bg-amber-600 transition"
          >
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
