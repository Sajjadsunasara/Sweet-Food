import React from "react";
import { Search, Bell, User, Menu, ChevronDown } from "lucide-react";

const AdminNavbar = ({ sidebarOpen, setSidebarOpen, searchQuery, setSearchQuery }) => {
  return (
    <header className="fixed top-0 left-64 right-0 z-30 bg-white shadow-sm border-b border-gray-200 h-16 flex items-center px-6">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 rounded-md hover:bg-gray-100"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Search Bar */}
          <div className="relative w-96 max-w-md">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search anything..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
形式的
              className="w-full text-sm px-3 font-semibold  text-gray-500 py-2 border bg-gray-200 italic border-gray-300 focus:outline-none focus:ring-1 focus:ring-orange-500"
            />
          </div>
        </div>

        
      </div>
    </header>
  );
};

export default AdminNavbar;