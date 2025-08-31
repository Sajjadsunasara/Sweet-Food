import React, { useEffect, useState } from "react";
import {
  Activity,
  Home,
  BarChart3,
  Users,
  ShoppingCart,
  Package,
  FileText,
  Calendar,
  User,
  LogOut,
  X,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { useNavigate, useLocation, Link } from "react-router-dom";

const AdminSidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  useEffect(() => {
    const storUsername = localStorage.getItem("username");
    if (storUsername) {
      setUsername(storUsername);
    }
  }, []);

  useEffect(() => {
    const storEmail = localStorage.getItem("email");
    if (storEmail) {
      setEmail(storEmail);
    }
  }, []);

  const handlelogout = () => {
    localStorage.removeItem("isLogged");
    localStorage.removeItem("token");
    navigate("/admin/adminlogin");
  };

  const navItemClass = (path) =>
    `flex items-center space-x-3 px-4 py-3  transition-all duration-200 ${
      currentPath === path
        ? "bg-white text-orange-600 shadow-md"
        : "text-orange-100 hover:bg-orange-500 hover:text-white"
    }`;

  return (
    <div
      className={`fixed left-0 top-0 h-full w-64 bg-gradient-to-b from-amber-600 to-orange-700 shadow-xl transform transition-transform duration-300 ease-in-out z-50 ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      }`}
    >
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="flex items-center justify-between p-6 border-b border-orange-500">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-orange-600" />
            </div>
            <span className="text-xl font-bold text-white">BizDash Pro</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 rounded-md hover:bg-orange-500"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          <ul className="space-y-1">
            <li>
              <Link
                to="/admin/dashboard"
                className={navItemClass("/admin/dashboard")}
              >
                <Home className="w-5 h-5" />
                <span className="font-medium">Dashboard</span>
                <ChevronRight className="w-4 h-4 ml-auto" />
              </Link>
            </li>
            <li>
              <Link
                to="/admin/categories"
                className={navItemClass("/admin/categories")}
              >
                <BarChart3 className="w-5 h-5" />
                <span className="font-medium">Categories</span>
              </Link>
            </li>
            <li>
              <Link
                to="/admin/products"
                className={navItemClass("/admin/products")}
              >
                <Users className="w-5 h-5" />
                <span className="font-medium">Products</span>
              </Link>
            </li>
            <li>
              <Link to="/orders" className={navItemClass("/orders")}>
                <ShoppingCart className="w-5 h-5" />
                <span className="font-medium">Orders</span>
              </Link>
            </li>
            <li>
              <Link to="/products" className={navItemClass("/products")}>
                <Package className="w-5 h-5" />
                <span className="font-medium">Products</span>
              </Link>
            </li>
            <li>
              <Link to="/reports" className={navItemClass("/reports")}>
                <FileText className="w-5 h-5" />
                <span className="font-medium">Reports</span>
              </Link>
            </li>

            <li>
              <button
                onClick={handlelogout}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-orange-100 hover:bg-orange-500 hover:text-white transition-all duration-200"
              >
                <LogOut className="w-5 h-5" />
                <span className="font-medium">Log out</span>
              </button>
            </li>
          </ul>
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-orange-500">
          <div className="flex items-center space-x-3 p-3 rounded bg-orange-500 bg-opacity-20">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-orange-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white">
                {username || "Alex Johnson"}
              </p>
              <p className="text-xs text-orange-100 truncate">
                {email || "your-email@example.com"}
              </p>
            </div>
            <ChevronDown className="w-4 h-4 text-orange-100" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSidebar;
