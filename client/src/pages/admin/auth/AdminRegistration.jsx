// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const AdminSignup = () => {
//     const navigate = useNavigate();
//   const [formData, setFormData] = useState({ 
//     username: "", 
//     email: "", 
//     password: "" 
//   });
//   const [errorMsg, setErrorMsg] = useState("");
//   const [successMsg, setSuccessMsg] = useState("");

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prevData) => ({
//       ...prevData,
//       [name]: value,
//     }));
//     // Clear messages when user starts typing
//     setErrorMsg("");
//     setSuccessMsg("");
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     // Basic validation
//     if (formData.username.length < 3) {
//       setErrorMsg("Username must be at least 3 characters long");
//       return;
//     }
    
//     if (formData.password.length < 6) {
//       setErrorMsg("Password must be at least 6 characters long");
//       return;
//     }

//     try {
//       // Simulate API call
//       console.log("Signup attempt:", formData);
      
//       // Simulate success
//       setSuccessMsg("Account created successfully! You can now login.");
//       setFormData({ username: "", email: "", password: "" });
      
//     } catch (error) {
//       setErrorMsg("Signup failed. Please try again.");
//     }
//   };

//   const handleLoginClick = () => {
//      navigate("/admin/adminlogin")
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
//       <div className="bg-white p-8 shadow-xl w-full max-w-md ">
//         <div className="text-center mb-6 border-b-2 border-orange-300 pb-4">
//           <h2 className="text-3xl font-bold italic text-orange-500">
//             Create Account
//           </h2>
//           <p className="text-sm italic text-gray-600">
//             Join our admin panel
//           </p>
//         </div>

//         <div className="space-y-4">
//           {/* Username */}
//           <div>
//             <label className="block text-sm italic font-medium text-gray-600 mb-2">
//               Username
//             </label>
//             <input
//               type="text"
//               name="username"
//               value={formData.username}
//               onChange={handleInputChange}
//               placeholder="Enter your username"
//               className="w-full text-sm px-3 font-semibold  text-gray-500 py-2 border bg-gray-200 italic border-gray-300 focus:outline-none focus:ring-1 focus:ring-orange-500"
//               required
//               minLength="3"
//             />
//           </div>

//           {/* Email */}
//           <div>
//             <label className="block text-sm italic font-medium text-gray-600 mb-2">
//               Email
//             </label>
//             <input
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleInputChange}
//               placeholder="Enter your email"
//               className="w-full text-sm px-3 font-semibold  text-gray-500 py-2 border bg-gray-200 italic border-gray-300 focus:outline-none focus:ring-1 focus:ring-orange-500"
//               required
//             />
//           </div>

//           {/* Password */}
//           <div>
//             <label className="block text-sm italic font-medium text-gray-600 mb-2">
//               Password
//             </label>
//             <input
//               type="password"
//               name="password"
//               value={formData.password}
//               onChange={handleInputChange}
//               placeholder="Enter your password"
//               className="w-full text-sm px-3 font-semibold  text-gray-500 py-2 border bg-gray-200 italic border-gray-300 focus:outline-none focus:ring-1 focus:ring-orange-500"
//               required
//               minLength="6"
//             />
//             <p className="text-xs text-gray-500 mt-1 italic">
//               Password must be at least 6 characters
//             </p>
//           </div>

//           {/* Error Message */}
//           {errorMsg && (
//             <div className="bg-red-50 border border-red-200 p-3">
//               <p className="text-red-600 text-sm font-medium text-center">
//                 {errorMsg}
//               </p>
//             </div>
//           )}

//           {/* Success Message */}
//           {successMsg && (
//             <div className="bg-green-50 border border-green-200 rounded p-3">
//               <p className="text-green-600 text-sm font-medium text-center">
//                 {successMsg}
//               </p>
//             </div>
//           )}

//           {/* Submit Button */}
//           <button
//             type="button"
//             onClick={handleSubmit}
//             className="w-full cursor-pointer tracking-wide bg-gradient-to-r from-amber-500 to-orange-600 text-white py-3 mt-4 font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-200 shadow-md"
//           >
//              Create Account
//           </button>
//         </div>

//         {/* Login Section */}
//         {/* <div className="mt-6 pt-4 border-t border-gray-200">
//           <div className="text-center">
//             <p className="text-sm text-gray-600 mb-3">
//               Already have an account?
//             </p>
//             <button
//               type="button"
//               onClick={handleLoginClick}
//               className="w-full cursor-pointer tracking-wide bg-gradient-to-r from-amber-500 to-orange-600 text-white py-3 font-semibold rounded-lg hover:from-amber-600 hover:to-orange-700 transition-all duration-200 transform hover:scale-[1.02] shadow-md border-2 border-transparent hover:border-orange-300"
//             >
//               🔒 Login Here
//             </button>
//           </div>
//         </div> */}

//         {/* Alternative simple link */}
        
//         <div className="mt-6 text-center">
//           <p className="text-sm text-gray-600">
//             Already have an account?{" "}
//             <button
//               type="button"
//               onClick={handleLoginClick}
//               className="text-blue-500 font-semibold hover:text-blue-700 cursor-pointer underline underline-offset-2 transition-colors duration-200"
//             >
//               Login here
//             </button>
//           </p>
//         </div>
       
//       </div>
//     </div>
//   );
// };

// export default AdminSignup;