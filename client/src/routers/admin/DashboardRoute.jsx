import { Routes, Route } from "react-router-dom";
import Dashboard from "../../pages/admin/dashboard/Dashboard";
import NotFound from "../../components/clientComponent/NotFound";
import ShowCategories from "../../pages/admin/categories/ShowCategories";
import AdminLayout from "../../layouts/adminLayout/AdminLayout";
import AddCategories from "../../pages/admin/categories/AddCategories";
import UpdateCategories from "../../pages/admin/categories/UpdateCatogories";
import AdminLogin from "../../pages/admin/auth/AdminLogin";
import ProtectedRoute from "../../pages/admin/auth/ProtectedRoute";
import ShowProduct from "../../pages/admin/product/ShowProduct";
import AddProduct from "../../pages/admin/product/AddProduct";
import AuthGuard from "../../pages/auth/AuthGuard";
import PageGuard from "../../pages/auth/PageGuard";
import UpdateProduct from "../../pages/admin/product/UpdateProduct";
const DashboardRoute = () => {
  return (
    <Routes>
      <Route
        path="/adminlogin"
        element={
          <PageGuard>
            <AdminLogin />
          </PageGuard>
        }
      />

      <Route element={<ProtectedRoute />}>
        <Route
          path="/"
          element={
            <AuthGuard>
              <AdminLayout />
            </AuthGuard>
          }
        >
          <Route
            path="/dashboard"
            element={
              <AuthGuard>
                <Dashboard />
              </AuthGuard>
            }
          />
          <Route
            path="/products"
            element={
              <AuthGuard>
                <ShowProduct />
              </AuthGuard>
            }
          />
          <Route
            path="/addproducts"
            element={
              <AuthGuard>
                <AddProduct />
              </AuthGuard>
            }
          />
           <Route
            path="/updateproducts/:id"
            element={
              <AuthGuard>
                <UpdateProduct />
              </AuthGuard>
            }
          />
          <Route
            path="/categories"
            element={
              <AuthGuard>
                <ShowCategories />
              </AuthGuard>
            }
          />
          <Route
            path="/addcategories"
            element={
              <AuthGuard>
                <AddCategories />
              </AuthGuard>
            }
          />
          <Route
            path="/updatecategories/:id"
            element={
              <AuthGuard>
                <UpdateCategories />
              </AuthGuard>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default DashboardRoute;
