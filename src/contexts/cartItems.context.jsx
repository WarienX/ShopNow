import { createContext, useState } from "react";
import PRODUCTS from '../shop-data.json';

export const CartItemsContext = createContext({
    items: []
})

export const CartItemsProvider = ({children}) => {
    const [items, setCartItems] = useState(PRODUCTS);
    const value = {items, setCartItems};

    return (
        <CartItemsContext.Provider value={value}>{children}</CartItemsContext.Provider>
    )
}