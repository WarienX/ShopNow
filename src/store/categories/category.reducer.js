import { createSlice } from "@reduxjs/toolkit";
import { getShopCategoriesDocs } from "../../utils/firebase/firebase.utlis";
// import { CATEGORIES_ACTION_TYPES } from './category.types'

export const CATEGORIES_INIT_STATE = {
    categoriesList: [],
    isLoading: false,
    error: null
}

export const categoriesSlice = createSlice({
    name: 'categories',
    initialState: CATEGORIES_INIT_STATE,
    reducers: {
        getCategoriesListStart(state) {
            state.isLoading = true;
        },
        getCategoriesListSuccess(state,action) {
            state.categoriesList = action.payload;
            state.isLoading = false;
        },
        getCategoriesListFailed(state,action) {
            state.error = action.payload;
            state.isLoading = false;
        }
    }
})

export const { getCategoriesListStart, getCategoriesListSuccess, getCategoriesListFailed } = categoriesSlice.actions;

export const getCategoriesListAsync = () => {
    return async function(dispatch) {
        dispatch(getCategoriesListStart());
        try {
            const categoriesList = await getShopCategoriesDocs();
            console.log(categoriesList);
            dispatch(getCategoriesListSuccess(categoriesList));
        } catch (error) {
            dispatch(getCategoriesListFailed(error));
        }
    }
}

export const categoriesReducer = categoriesSlice.reducer;