import React from "react";
import Header from "../../components/clientComponent/Header";
import { Outlet } from "react-router-dom";
import Footer from "../../components/clientComponent/Footer";

const MainLayout = () => {
  return (
    <div>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
