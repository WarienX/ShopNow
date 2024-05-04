import { createSelector } from "reselect";

const selectCartReducer = state => state.cart;

// export const selectIsCartOpen = (state) => state.cart.isCartOpen;
export const selectIsCartOpen = createSelector([selectCartReducer], (cart) => cart.isCartOpen);

// export const selectCartItems = (state) => state.cart.cartItems;
export const selectCartItems = createSelector([selectCartReducer], (cart) => cart.cartItems);

// export const selectCartLength = (state) => state.cart.cartLength;
export const selectCartLength = createSelector([selectCartReducer], (cart) => cart.cartLength);

// export const selectCartTotal = (state) => state.cart.cartTotal;
export const selectCartTotal = createSelector([selectCartReducer], (cart) => cart.cartTotal);