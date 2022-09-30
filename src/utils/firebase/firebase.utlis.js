// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { createUserWithEmailAndPassword, getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signInWithRedirect, signOut } from "firebase/auth";

import { doc, getDoc, getFirestore, setDoc } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCE5xvJMu0oju1Q8EX2f475FIpi3dTLJ54",
  authDomain: "shopnow-db.firebaseapp.com",
  projectId: "shopnow-db",
  storageBucket: "shopnow-db.appspot.com",
  messagingSenderId: "294602207843",
  appId: "1:294602207843:web:b3276c94d63df51aa77e56"
};

// Initialize Firebase
// const firebaseApp = initializeApp(firebaseConfig);
initializeApp(firebaseConfig);

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
    prompt: "select_account"
});

export const auth = getAuth();

export const signInWithGooglePopup = () => signInWithPopup(auth, googleProvider);
export const signInWithGoogleRedirect = () => signInWithRedirect(auth, googleProvider);

export const db = getFirestore();

export const createUserDoc = async (userAuth) => {
    const userDocRef = doc(db, 'users', userAuth.uid);
    console.log(`User Doc ref: ${JSON.stringify(userDocRef)}`);

    const userSnapshot = await getDoc(userDocRef);
    console.log(userSnapshot);

    if (!userSnapshot.exists()) {
        const { uid, displayName, email } = userAuth;
        const createdAt = new Date().toISOString();

        try {
            await setDoc(userDocRef, {
                uid,
                displayName,
                email,
                createdAt
            });
        } catch(error) {
            console.log(`Error creating user ${error.message}`);
        }
    }

    return userDocRef;
}

export const createEmailAuthUser = async ({ email, password }) => {
    return await createUserWithEmailAndPassword(auth, email, password);
}

export const signInUserWithEmailPassword = async ({ email, password }) => {
    console.log(email);
    console.log(password);
    return await signInWithEmailAndPassword(auth, email, password);
}

export const signOutUser = async () => await signOut(auth);

export const onAuthStateChangedListener = (callback) => onAuthStateChanged(auth, callback);