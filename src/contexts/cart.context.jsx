import { createContext, useState } from "react";

export const CartContext = createContext({
    isCartOpen: false,
    setIsCartOpen: () => {},
    cartItems: [],
    addToCart: () => {},
    deleteCartItem: () => {},
    deleteItem: () => {},
    getCartLength: () => {}
})

export const CartProvider = ({children}) => {
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [cartItems, setCartItems] = useState([]);
    const [cartLength, setCartLength] = useState(0);
    const [cartTotal, setCartTotal] = useState(0);

    const addToCart = (item) => {
        console.log(`Add To cart item ${JSON.stringify(item)}`);
        console.log(`cart item length ${JSON.stringify(cartItems.length)}`);
        if (cartItems.length === 0) {
            item.quantity = 1;
            cartItems.push(item);
            setCartItems(cartItems);
        } else {
            let selItemPos = cartItems.findIndex(cartitem => cartitem.pk === item.pk);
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

    const deleteCartItem = (item) => {
        let selItemPos = cartItems.findIndex(cartitem => cartitem.pk === item.pk);
        if (selItemPos >= 0) {
            if (cartItems[selItemPos].quantity > 1) {
                cartItems[selItemPos].quantity -= 1;
            } else {
                // alert('Min. Quantity 1 required else delete item');
                let resp = prompt('Are you sure you want to delete this item? Y or N','N');
                if (resp.toLowerCase() === 'y') {
                    deleteItem(item);
                } else {
                    alert('Item not deleted');
                }
            }
        } else {
            alert('Item not found');
        }
        getCartLength();
    }

    const deleteItem = (item) => {
        let selItemPos = cartItems.findIndex(cartitem => cartitem.pk === item.pk);
        if (selItemPos >= 0) {
            cartItems.splice(selItemPos, 1);
        } else {
            alert('Item not found');
        }
        getCartLength();
    }

    const getCartLength = () => {
        let cartLen = 0;
        let totalAmount = 0;

        cartItems.map(item => {
            return cartLen += item.quantity;
        });
        setCartLength(cartLen);

        cartItems.map(item => {
            return totalAmount += (item.quantity * item.price.value);
        });
        setCartTotal(totalAmount);
    }

    const value = {isCartOpen, setIsCartOpen, cartItems, addToCart, deleteCartItem, deleteItem, cartLength, cartTotal};

    return (
        <CartContext.Provider value={value}>{children}</CartContext.Provider>
    )
}