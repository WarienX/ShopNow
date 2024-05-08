import { takeLatest, all, call, put } from 'redux-saga/effects'
import { getShopCategoriesDocs } from "../../utils/firebase/firebase.utlis";
import { getCategoriesListSuccess, getCategoriesListFailed } from "./category.action";
import { CATEGORIES_ACTION_TYPES } from './category.types';

/* export const getCategoriesListAsync = () => {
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
} */

export function* getCategoriesListAsync() {
    try {
        const categoriesList = yield call(getShopCategoriesDocs);
        console.log(categoriesList);
        yield put(getCategoriesListSuccess(categoriesList));
    } catch (error) {
        yield put(getCategoriesListFailed(error));
    }
}

export function* onCategoriesFetch() {
    yield takeLatest(CATEGORIES_ACTION_TYPES.GET_CATEGORIES_LIST_START, getCategoriesListAsync);
}

export function* categoriesSaga() {
    yield all([call(onCategoriesFetch)])
}