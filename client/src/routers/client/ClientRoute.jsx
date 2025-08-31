import React from "react";
import { Routes, Route } from "react-router-dom";
import About from "../../pages/client/About";
import ContectUs from "../../pages/client/ContectUs";
import MainLayout from "../../layouts/clientLayout/MainLayout";
import Home from "../../pages/client/home/Home";
import NotFound from "../../components/clientComponent/NotFound";
import ShowCategoryByProduct from "../../pages/client/ShowCategoryByProduct";

const ClientRoute = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<ContectUs />} />
          <Route path="/show-category-by-product/:category_id" element={<ShowCategoryByProduct />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
};

export default ClientRoute;
