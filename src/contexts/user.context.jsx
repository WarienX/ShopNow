import { createContext, useEffect, useReducer } from "react";
import { createUserDoc, onAuthStateChangedListener } from "../utils/firebase/firebase.utlis";
import { createAction } from "../utils/reducer/reducer.utils"

export const UserContext = createContext({
    currentUser: null,
    setCurrentUser: () => null
})

export const USER_ACTION_TYPES = {
    SET_CURRENT_USER: 'SET_CURRENT_USER'
}
const INIT_STATE = {
    currentUser: null
}

const userDataReducer = ( state, action ) => {
    console.log(`Dispatched action ${JSON.stringify(action)}`);
    const { type, payload } = action;

    switch(type) {
        case USER_ACTION_TYPES.SET_CURRENT_USER:
            return {
                ...state,
                currentUser: payload
            }
        default:
            throw new Error(`Invalid Type ${type} in User Reducer, try again`)
    }
}

export const UserProvider = ({ children }) => {
    const [ { currentUser }, dispatch ] = useReducer(userDataReducer, INIT_STATE);
    console.log(`Current User data ${JSON.stringify(currentUser)}`)

    const setCurrentUser = (user) => {
        dispatch(createAction(USER_ACTION_TYPES.SET_CURRENT_USER,user));
    }
    const value = {currentUser, setCurrentUser};

    useEffect(() => {
        const unsubscribe = onAuthStateChangedListener((user) => {
            console.log(user);
            if (user != null) {
                createUserDoc(user);
            }
            setCurrentUser(user);
        })

        return unsubscribe;
    }, [currentUser])

    return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}