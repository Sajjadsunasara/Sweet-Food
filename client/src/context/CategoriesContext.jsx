import axios from "axios";
import { useContext } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { createContext } from "react";

const CategoriesContext = createContext();

const GetCategoryAPI = import.meta.env.VITE_GET_CATEGORIES_API;

export const CategoriesProvider = ({ children }) => {
  const [categories, setCategoris] = useState([]);
console.log(categories)
  const fetchCategories = async () => {
    try {
      const res = await axios.get(GetCategoryAPI);
      setCategoris(res.data);
    } catch (error) {
      console.log("Error Fetching Categories !", error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <CategoriesContext.Provider value={{ categories,fetchCategories }}>
      {children}
    </CategoriesContext.Provider>
  );
};

export const useCategories = () => useContext(CategoriesContext);