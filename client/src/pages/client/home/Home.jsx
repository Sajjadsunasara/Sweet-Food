// import Banner from "../../../components/clientComponent/Banner";
// import { useCategories } from "../../../context/CategoriesContext";

// const Home = () => {
//   const { categories } = useCategories();

//   return (
//     <div className="p-4">
//       <Banner />

//       <h2 className="text-2xl font-bold mt-8 mb-4 bg-gradient-to-r from-amber-500 to-orange-700 bg-clip-text text-transparent">
//         Our Categories
//       </h2>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//         {categories.map((category) => (
//           <div
//             key={category.id}
//             className="border rounded-xl shadow-md p-4 hover:shadow-lg transition-all duration-200"
//           >
//             <img
//               src={`/uploads/${category.image}`}
//               alt={category.name}
//               className="w-full h-40 object-cover rounded-md mb-3"
//             />
//             <h3 className="text-lg font-semibold text-gray-800">
//               {category.name}
//             </h3>
//             <p
//               className={`text-sm mt-1 font-medium ${
//                 category.status === "active" ? "text-green-600" : "text-red-500"
//               }`}
//             >
//               Status: {category.status}
//             </p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Home;

import Banner from "../../../components/clientComponent/Banner";
import { useCategories } from "../../../context/CategoriesContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const { categories } = useCategories();
  const [hoveredCard, setHoveredCard] = useState(null);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Hero Section with Banner */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-400/10 to-pink-400/10 blur-3xl"></div>
        <Banner />
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-amber-500 via-orange-600 to-red-600 bg-clip-text text-transparent">
              Our Categories
            </span>
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Discover our curated collection of premium categories, each crafted
            with attention to detail and quality
          </p>

          {/* Decorative Line */}
          <div className="flex items-center justify-center mt-8">
            <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent w-32"></div>
            <div className="mx-4 w-2 h-2 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full"></div>
            <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent w-32"></div>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {categories.map((category, index) => (
            <div
              key={category.id}
              className={`group relative bg-gray-100  shadow-lg transition-all duration-500 overflow-hidden border border-gray-100 ${
                hoveredCard === category.id ? "-translate-y-2" : ""
              }`}
              onMouseEnter={() => setHoveredCard(category.id)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                animationDelay: `${index * 100}ms`,
                animation: "fadeInUp 0.6s ease-out forwards",
              }}
            >
              {/* Card Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500/0 via-orange-500/0 to-red-500/0 group-hover:from-amber-500/5 group-hover:via-orange-500/5 group-hover:to-red-500/5 transition-all duration-500 "></div>

              {/* Image Container */}
              <div className="relative overflow-hidden ">
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-transform duration-500 z-10"></div>
                <img
                  src={`/uploads/categoriesImage/${category.image}`}
                  alt={category.name}
                  className="w-full h-40 object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Content */}
              <div className="px-4 py-4">
                <div className="flex items-center justify-between">
                  <h3 className=" font-bold text-gray-800 mb-2 group-hover:text-gray-900 transition-colors duration-200">
                    {category.name}
                  </h3>
                  {/* Arrow Icon */}
                  <div
                    className="w-8 h-8 cursor-pointer bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center transform group-hover:rotate-45 transition-transform duration-300 shadow-lg"
                    onClick={() =>
                      navigate(`/show-category-by-product/${category.id}`)
                    }
                  >
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 17L17 7M17 7H7M17 7V17"
                      />
                    </svg>
                  </div>
                </div>

                {/* Bottom Accent Line */}
                <div className="mt-4 h-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-amber-500/0 to-orange-500/0 group-hover:from-amber-500/5 group-hover:to-orange-500/5 transition-all duration-500  pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {categories.length === 0 && (
          <div className="text-center py-20">
            <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center">
              <svg
                className="w-16 h-16 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-700 mb-2">
              No Categories Found
            </h3>
            <p className="text-gray-500 max-w-md mx-auto">
              Categories will appear here once they are added to the system.
            </p>
          </div>
        )}
      </div>

      {/* Background Decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-amber-400/5 to-orange-500/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-blue-400/5 to-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
