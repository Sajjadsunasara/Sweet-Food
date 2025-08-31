import React from "react";
import ClientRoute from "./routers/client/ClientRoute";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardRoute from "./routers/admin/DashboardRoute";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/*" element={<ClientRoute />} />
           <Route path="/admin/*" element={<DashboardRoute />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
