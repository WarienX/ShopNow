import { createSlice } from "@reduxjs/toolkit";

const INIT_STATE = {
    currentUser: null
}

export const userDataSlice = createSlice({
    name: 'user',
    initialState: INIT_STATE,
    reducers: {
        setCurrentUser(state,action) {
            state.currentUser = action.payload
        }
    }
})

export const { setCurrentUser } = userDataSlice.actions;

export const userDataReducer = userDataSlice.reducer;
