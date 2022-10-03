import { createContext, useState } from "react";

export const CartContext = createContext({
    isCartOpen: false,
    setIsCartOpen: () => {},
    cartItems: [],
    addItemToCart: () => {}
})

export const CartProvider = ({children}) => {
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (item) => {
        if (cartItems.length === 0) {
            item.quantity = 1;
            cartItems.push(item);
            setCartItems(cartItems);
        } else {
            let selItemPos = cartItems.findIndex(cartitem => cartitem.id === item.id);
            if (selItemPos >= 0) {
                cartItems[selItemPos].quantity += 1;
                setCartItems(cartItems);
            } else {
                item.quantity = 1;
                cartItems.push(item);
                setCartItems(cartItems);
            }
        }
    }

    const value = {isCartOpen, setIsCartOpen, cartItems, addToCart};

    return (
        <CartContext.Provider value={value}>{children}</CartContext.Provider>
    )
}