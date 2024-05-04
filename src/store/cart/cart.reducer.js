import { CART_ACTION_TYPES } from './cart.types';

const CART_INIT_STATE = {
    isCartOpen: false,
    cartItems: [],
    cartLength: 0,
    cartTotal: 0
}

export const cartReducer = ( state = CART_INIT_STATE, action ) => {
    // console.log(`Dispatched action ${JSON.stringify(action)}`);
    const { type, payload } = action;

    switch(type) {
        case CART_ACTION_TYPES.SET_CART_OPEN:
            return {
                ...state,
                isCartOpen: payload
            }
/*         case CART_ACTION_TYPES.SET_CART_ITEMS:
            return {
                ...state,
                cartItems: payload,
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
            } */
        case CART_ACTION_TYPES.UPDATE_CART:
            const {cartItems, cartLength, cartTotal} = payload
            return {
                ...state,
                cartItems,
                cartLength,
                cartTotal
            }
        default:
            return state;
    }
}