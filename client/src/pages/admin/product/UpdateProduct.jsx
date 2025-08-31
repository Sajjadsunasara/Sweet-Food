import React, { useEffect, useState } from "react";
import {  useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { Toaster, toast } from "react-hot-toast";
import { useCategories } from "../../../context/CategoriesContext";

const getSingleProductAPI = import.meta.env.VITE_GET_SINGLE_PRODUCT_API;
const updateProductAPI = import.meta.env.VITE_UPDATE_PRODUCTS_API;

const UpdateProduct = () => {
  const { id } = useParams();
  const { categories } = useCategories();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    category_id: "",
    price: "",
    stock: "",
    description: "",
    image: null,
  });

  useEffect(() => {
    axios
      .get(`${getSingleProductAPI}/${id}`)
      .then((response) => {
        const product = response.data;
        setFormData({
          name: product.name,
          category_id: product.category_id,
          price: product.price,
          stock: product.stock,
          description: product.description,
          image: product.image,
        });
      })
      .catch((error) => {
        console.error("Error Fetching product data:", error);
        toast.error("Error fetching product data!");
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      image: e.target.files[0],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updateformdata = new FormData();
    updateformdata.append("name", formData.name);
    updateformdata.append("category_id", formData.category_id);
    updateformdata.append("price", formData.price);
    updateformdata.append("stock", formData.stock);
    updateformdata.append("description", formData.description);
    updateformdata.append("image", formData.image);
    try {
      await axios.put(`${updateProductAPI}/${id}`, updateformdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Product updated successfully!");
      navigate("/admin/products");
    } catch (error) {
      console.error("Error updating product:", error);
      toast.error("Error updating product!");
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
            Update Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateProduct;
