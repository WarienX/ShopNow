import { createContext, useReducer } from "react";
import { createAction } from "../utils/reducer/reducer.utils"

export const CartContext = createContext({
    isCartOpen: false,
    setIsCartOpen: () => {},
    cartItems: [],
    addToCart: () => {},
    deleteCartItem: () => {},
    deleteItem: () => {},
    getCartLength: () => {}
})

export const CART_ACTION_TYPES = {
    SET_CART_OPEN: 'SET_CART_OPEN',
    SET_CART_ITEMS: 'SET_CART_ITEMS',
    SET_CART_LENGTH: 'SET_CART_LENGTH',
    SET_CART_TOTAL: 'SET_CART_TOTAL'
}

const INIT_STATE = {
    isCartOpen: false,
    cartItems: [],
    cartLength: 0,
    cartTotal: 0
}

const cartReducer = ( state, action ) => {
    console.log(`Dispatched action ${JSON.stringify(action)}`);
    const { type, payload } = action;

    switch(type) {
        case CART_ACTION_TYPES.SET_CART_OPEN:
            return {
                ...state,
                isCartOpen: payload
            }
        case CART_ACTION_TYPES.SET_CART_ITEMS:
            return {
                ...state,
                cartItems: payload
            }
        case CART_ACTION_TYPES.SET_CART_LENGTH:
            return {
                ...state,
                cartLength: payload
            }
        case CART_ACTION_TYPES.SET_CART_TOTAL:
            return {
                ...state,
                cartTotal: payload
            }
        default:
            throw new Error(`Invalid Type ${type} in Cart Reducer, try again`)
    }
}

export const CartProvider = ({children}) => {
    /* const [isCartOpen, setIsCartOpen] = useState(false);
    const [cartItems, setCartItems] = useState([]);
    const [cartLength, setCartLength] = useState(0);
    const [cartTotal, setCartTotal] = useState(0); */
    const [ { isCartOpen, cartItems, cartLength, cartTotal }, dispatch ] = useReducer(cartReducer, INIT_STATE);

    const setIsCartOpen = (setCartOpen) => {
        dispatch(createAction(CART_ACTION_TYPES.SET_CART_OPEN,setCartOpen));
    }

    const setCartItems = (cartItems) => {
        dispatch(createAction(CART_ACTION_TYPES.SET_CART_ITEMS,cartItems));
    }
    
    const setCartLength = (cartLength) => {
        dispatch(createAction(CART_ACTION_TYPES.SET_CART_LENGTH,cartLength));
    }
    
    const setCartTotal = (cartTotal) => {
        dispatch(createAction(CART_ACTION_TYPES.SET_CART_TOTAL,cartTotal));
    }

    const addToCart = (item) => {
        console.log(`Add To cart item ${JSON.stringify(item)}`);
        console.log(`cart item length ${JSON.stringify(cartItems.length)}`);
        if (cartItems.length === 0) {
            setItemInCart(item);
        } else {
            let selItemPos = cartItems.findIndex(cartitem => cartitem.pk === item.pk);
            if (selItemPos >= 0) {
                cartItems[selItemPos].quantity += 1;
                setCartItems(cartItems);
            } else {
                setItemInCart(item);
            }
        }
        getCartLength();
    }

    const setItemInCart = (item) => {
        item.quantity = 1;
        cartItems.push(item);
        setCartItems(cartItems);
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