import { createContext, useState } from "react";

export const CartContext = createContext({
    isCartOpen: false,
    setIsCartOpen: () => {},
    cartItems: [],
    addToCart: () => {},
    getCartLength: () => {}
})

export const CartProvider = ({children}) => {
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [cartItems, setCartItems] = useState([]);
    const [cartLength, setCartLength] = useState(0);

    const addToCart = (item) => {
        console.log(`Add To cart item ${JSON.stringify(item)}`);
        console.log(`cart item length ${JSON.stringify(cartItems.length)}`);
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
        getCartLength();
    }

    const getCartLength = () => {
        let cartLen = 0;

        cartItems.map(item => {
            return cartLen += item.quantity;
        });
        setCartLength(cartLen);
        // return cartLength;
    }

    const value = {isCartOpen, setIsCartOpen, cartItems, addToCart, cartLength};

    return (
        <CartContext.Provider value={value}>{children}</CartContext.Provider>
    )
}