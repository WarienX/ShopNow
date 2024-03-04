import { combineReducers } from 'redux';

import { userDataReducer } from './user/user.reducer'

export const rootReducer = combineReducers({
    user: userDataReducer
})