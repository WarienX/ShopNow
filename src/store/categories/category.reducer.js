import { CATEGORIES_ACTION_TYPES } from './category.types'

export const CATEGORIES_INIT_STATE = {
    categoriesList: [],
    isLoading: false,
    error: null
}

export const categoriesReducer = (state = CATEGORIES_INIT_STATE, action) => {
    const { type, payload } = action;

    switch(type) {
        case CATEGORIES_ACTION_TYPES.GET_CATEGORIES_LIST_START:
            return {
                ...state,
                isLoading: true
            };
        case CATEGORIES_ACTION_TYPES.GET_CATEGORIES_LIST_SUCCESS:
            return {
                ...state,
                categoriesList: payload,
                isLoading: false
            };
        case CATEGORIES_ACTION_TYPES.GET_CATEGORIES_LIST_FAILED:
            return {
                ...state,
                error: payload,
                isLoading: false
            };
        default:
            return state;
    }
}