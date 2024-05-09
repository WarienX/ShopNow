import { createSlice } from "@reduxjs/toolkit";

const CART_INIT_STATE = {
    isCartOpen: false,
    cartItems: [],
    cartLength: 0,
    cartTotal: 0
}

export const cartSlice = createSlice({
    name: 'cart',
    initialState: CART_INIT_STATE,
    reducers: {
        setIsCartOpen(state,action) {
            state.isCartOpen = action.payload
        },
        addItemToCart(state,action) {
            const { cartItemsList, item } = action.payload
            const newCartItems = addToCart(cartItemsList, item);
            const { cartLen, totalAmount } = getCartLength(newCartItems)
            state.cartItems = newCartItems
            state.cartLength = cartLen
            state.cartTotal = totalAmount
        },
        deleteItemFromCart(state,action) {
            const { cartItemsList, item, deleteItem } = action.payload
            const newCartItems = deleteItems(cartItemsList, item, deleteItem);
            const { cartLen, totalAmount } = getCartLength(newCartItems)
            state.cartItems = newCartItems
            state.cartLength = cartLen
            state.cartTotal = totalAmount
        }
    }
})

export const { setIsCartOpen, addItemToCart, deleteItemFromCart } = cartSlice.actions

export const addToCart = (cartItems, item) => {
    console.log(`Add To cart item ${JSON.stringify(item)}`);
    console.log(`cart item length ${JSON.stringify(cartItems.length)}`);

    let selItemPos = cartItems.findIndex(cartitem => cartitem.pk === item.pk);
    if (selItemPos >= 0) {
        const selItem = cartItems[selItemPos];
        return cartItems.map((item) => {
            if (item.pk === selItem.pk) {
                return {
                    ...item,
                    quantity: selItem.quantity + 1
                }
            } else {
                return item
            }
        })
    } else {
        return [...cartItems, {...item, quantity: 1}];
    }
}

const deleteItems = (cartItems, item, isDeleteItem) => {
    if (isDeleteItem === true) {
        return deleteItem(cartItems, item);
    } else {
        return deleteCartItem(cartItems, item)
    }
}

const deleteCartItem = (cartItems, item) => {
    let selItemPos = cartItems.findIndex(cartitem => cartitem.pk === item.pk);
    if (selItemPos >= 0) {
        if (cartItems[selItemPos].quantity > 1) {
            const selItem = cartItems[selItemPos];
            return cartItems.map((item) => {
                if (item.pk === selItem.pk) {
                    return {
                        ...item,
                        quantity: selItem.quantity - 1
                    }
                } else {
                    return item
                }
            })
        } else {
            let resp = prompt('Are you sure you want to delete this item? Y or N','N');
            if (resp.toLowerCase() === 'y') {
                return deleteItem(cartItems, item);
            } else {
                alert('Item not deleted');
                return cartItems;
            }
        }
    } else {
        alert('Item not found');
        return cartItems;
    }
}

const deleteItem = (cartItems, item) => {
    let selItemPos = cartItems.findIndex(cartitem => cartitem.pk === item.pk);
    if (selItemPos >= 0) {
        const delItem = cartItems[selItemPos];
        console.log(`Sel item ${JSON.stringify(delItem)}`);
        return [...cartItems].filter(x => x.pk !== delItem.pk)
    } else {
        alert('Item not found');
    }
    return cartItems;
}

const getCartLength = (cartItems) => {
    console.log(`getCartLength() ${cartItems.length}`)
    let cartLen = 0;
    let totalAmount = 0;

    cartItems.map(item => {
        return cartLen += item.quantity;
    });

    cartItems.map(item => {
        return totalAmount += (item.quantity * item.price.value);
    });
    return {
        cartLen,
        totalAmount
    }
}

export const cartReducer = cartSlice.reducer