import { USER_ACTION_TYPES } from "./user.types";

const INIT_STATE = {
    currentUser: null
}

export const userDataReducer = ( state = INIT_STATE, action ) => {
    // console.log(`Dispatched action ${JSON.stringify(action)}`);
    const { type, payload } = action;

    switch(type) {
        case USER_ACTION_TYPES.SET_CURRENT_USER:
            return {
                ...state,
                currentUser: payload
            }
        default:
            return state;
    }
}