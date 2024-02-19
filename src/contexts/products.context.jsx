import { useEffect } from "react";
import { createContext, useState } from "react";
import PRODUCTS from '../shop-data.json';
import { getShopCategoriesDocs } from "../utils/firebase/firebase.utlis";

export const ProductsContext = createContext({
    products: [],
    categoriesList: []
})

export const ProductsProvider = ({children}) => {
    const [products, setProducts] = useState(PRODUCTS);
    const [categoriesList, setCategoriesList] = useState([]);
    const value = {products, setProducts, categoriesList};

    useEffect(() => {
        const getCategories = async () => {
            const categoriesList = await getShopCategoriesDocs();
            console.log(categoriesList);
            setCategoriesList(categoriesList);
        }

        getCategories();
    },[]);

    return (
        <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>
    )
}