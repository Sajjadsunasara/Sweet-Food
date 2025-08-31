  import { StrictMode } from "react";
  import { createRoot } from "react-dom/client";
  import "./index.css";
  import App from "./App.jsx";
  import { CategoriesProvider } from "./context/CategoriesContext.jsx";
  import { ProductProvider } from "./context/ProductContext.jsx";

  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <CategoriesProvider>
        <ProductProvider>
        <App />
        </ProductProvider>
      </CategoriesProvider>
    </StrictMode>
  );
