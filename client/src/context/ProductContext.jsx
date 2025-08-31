import  axios from "axios";
import { useContext, useEffect, useState, createContext } from "react";

const ProductContext = createContext();

const getProductApi = import.meta.env.VITE_GET_PRODUCTS_API;

export const ProductProvider = ({children}) =>{
    const [products, setProducts] = useState([]);

    const fetchProducts = async () => {
        try {
            const response = await axios.get(getProductApi);
            setProducts(response.data);
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <ProductContext.Provider value={{ products }}>
            {children}
        </ProductContext.Provider>
    );
};

export const useProducts = () => {
    return useContext(ProductContext);
};
