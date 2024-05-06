import { getShopCategoriesDocs } from "../../utils/firebase/firebase.utlis";
import { createAction } from "../../utils/reducer/reducer.utils"
import { CATEGORIES_ACTION_TYPES } from './category.types'

/* export const setCategoriesList = (categoriesList) => {
    return createAction(CATEGORIES_ACTION_TYPES.SET_CATEGORIES_LIST,categoriesList);
} */

export const getCategoriesListStart = () => {
    return createAction(CATEGORIES_ACTION_TYPES.GET_CATEGORIES_LIST_START);
}

export const getCategoriesListSuccess = (categoriesList) => {
    return createAction(CATEGORIES_ACTION_TYPES.GET_CATEGORIES_LIST_SUCCESS, categoriesList);
}

export const getCategoriesListFailed = (error) => {
    return createAction(CATEGORIES_ACTION_TYPES.GET_CATEGORIES_LIST_FAILED, error);
}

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