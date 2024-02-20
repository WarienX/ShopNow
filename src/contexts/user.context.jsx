import { createContext, useEffect, useState } from "react";
import { createUserDoc, onAuthStateChangedListener } from "../utils/firebase/firebase.utlis";

export const UserContext = createContext({
    currentUser: null,
    setCurrentUser: () => null
})

export const UserProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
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