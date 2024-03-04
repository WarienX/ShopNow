import { CATEGORIES_ACTION_TYPES } from './category.types'

export const CATEGORIES_INIT_STATE = {
    categoriesList: []
}

export const categoriesReducer = (state = CATEGORIES_INIT_STATE, action) => {
    const { type, payload } = action;

    switch(type) {
        case CATEGORIES_ACTION_TYPES.SET_CATEGORIES_LIST:
            return {
                ...state,
                categoriesList: payload
            }
        default:
            return state;
    }
}