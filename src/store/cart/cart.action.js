import { createAction } from "../../utils/reducer/reducer.utils"
import { CART_ACTION_TYPES } from './cart.types';

/* export const addToCart = (cartItems, item) => {
    console.log(`Add To cart item ${JSON.stringify(item)}`);
    console.log(`cart item length ${JSON.stringify(cartItems.length)}`);

    let selItemPos = cartItems.findIndex(cartitem => cartitem.pk === item.pk);
    if (selItemPos >= 0) {
        cartItems[selItemPos].quantity += 1;
        return cartItems;
    } else {
        const itemsList = setItemInCart(cartItems, item);
        return itemsList;
    }
}

const setItemInCart = (cartItems, item) => {
    item.quantity = 1;
    cartItems.push(item);
    return cartItems;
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
            cartItems[selItemPos].quantity -= 1;
            return cartItems;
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
        cartItems.splice(selItemPos, 1);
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

export const setIsCartOpen = (setCartOpen) => {
    return createAction(CART_ACTION_TYPES.SET_CART_OPEN,setCartOpen);
}

export const addItemToCart = (cartItemsList, item) => {
    const newCartItems = addToCart(cartItemsList, item);
    const { cartLen, totalAmount } = getCartLength(newCartItems)
    return createAction(CART_ACTION_TYPES.UPDATE_CART,{ cartItems: newCartItems, cartLength: cartLen, cartTotal: totalAmount });
}

export const deleteItemFromCart = (cartItemsList, item, deleteItem) => {
    const newCartItems = deleteItems(cartItemsList, item, deleteItem);
    const { cartLen, totalAmount } = getCartLength(newCartItems)
    return createAction(CART_ACTION_TYPES.UPDATE_CART,{ cartItems: newCartItems, cartLength: cartLen, cartTotal: totalAmount });
} */