import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ADMINLOGINAPI = import.meta.env.VITE_ADMIN_LOGIN_API;

const AdminLogin = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errorMsg, setErrorMsg] = useState("");


  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value.trim(),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrorMsg(""); // clear previous errors

    try {
      const response = await axios.post(ADMINLOGINAPI, formData, {
        headers: { "Content-Type": "application/json" },
      });

      localStorage.setItem("isLogged", true);
      localStorage.setItem("token", response.data.accessToken);
      localStorage.setItem("email", formData.email);
      localStorage.setItem("username", response.data.user.username);

      // Set token in axios default headers for future requests
      axios.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${response.data.accessToken}`;
      navigate("/admin/dashboard");
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        "Server Error: Please try again later.";
      setErrorMsg(msg);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="bg-white p-8 shadow-xl w-full max-w-sm">
        <div className="text-center mb-4 border-b-2 border-orange-300 pb-2">
          <h2 className="text-3xl font-bold italic text-orange-500">
            Admin Panel
          </h2>
          <p className="text-sm italic text-gray-600">
            Please login to continue
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm italic font-medium text-gray-600 mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter your email"
              className="w-full px-3 text-sm font-semibold text-gray-500 bg-gray-200 py-2 italic border border-gray-300 focus:outline-none focus:ring-1 focus:ring-amber-500 disabled:bg-gray-300"
              required
            />
          </div>

          <div>
            <label className="block text-sm italic font-medium text-gray-600 mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Enter your password"
              className="w-full text-sm px-3 font-semibold text-gray-500 py-2 border bg-gray-200 italic border-gray-300 focus:outline-none focus:ring-1 focus:ring-orange-500 disabled:bg-gray-300"
              required
            />
          </div>

          {errorMsg && (
            <p className="text-red-600 text-sm font-semibold text-center">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            className="w-full cursor-pointer tracking-wide bg-gradient-to-r from-amber-500 to-orange-600 text-white py-2 mt-3 mb-3 font-semibold hover:opacity-90 transition disabled:opacity-50"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
