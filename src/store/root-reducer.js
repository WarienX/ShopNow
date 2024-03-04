import { combineReducers } from 'redux';

import { userDataReducer } from './user/user.reducer';
import { categoriesReducer } from './categories/category.reducer';

export const rootReducer = combineReducers({
    user: userDataReducer,
    categories: categoriesReducer
})