import { combineReducers } from '@reduxjs/toolkit';

import { userDataReducer } from './user/user.reducer';
import { categoriesReducer } from './categories/category.reducer';
import { cartReducer } from './cart/cart.reducer';

export const rootReducer = combineReducers({
    user: userDataReducer,
    categories: categoriesReducer,
    cart: cartReducer
})