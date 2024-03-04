// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { createUserWithEmailAndPassword, getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signInWithRedirect, signOut } from "firebase/auth";

import { collection, doc, getDoc, getDocs, getFirestore, query, setDoc, writeBatch } from "firebase/firestore";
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

// To create new collection and add items to collection
export const createShopItemsCollection = async (collectionKey, collectionToAdd) => {
    const collectionRef = collection(db, collectionKey);

    const batch = writeBatch(db);

    collectionToAdd.forEach((item) => {
        const docRef = doc(collectionRef, item.categoryCode.toLowerCase());
        batch.set(docRef, item);
    });

    await batch.commit();
    console.log('Done');
}

// To get categories collection and items
export const getShopCategoriesDocs = async () => {
    const collectionRef = collection(db, 'categories');

    const q = query(collectionRef);
    const querySnapshot = await getDocs(q);
    const categoryList = [];

    /* const categoryList = querySnapshot.docs.reduce((acc, doc) => {
        const { title, imageUrl, items, categoryCode, rangeFacets } = doc.data();
        acc[categoryCode] = {
            title, imageUrl, items, categoryCode, priceRange: rangeFacets[0]
        }

        categories.push(acc[categoryCode]);
        
        return categories;
    }, {}); */
    
    querySnapshot.docs.forEach((doc) => {
        const { title, imageUrl, items, categoryCode, rangeFacets } = doc.data();
        categoryList.push({
            title, imageUrl, items, categoryCode, priceRange: rangeFacets[0]
        });
    })

    return categoryList;
}

export const createUserDoc = async (userAuth) => {
    const userDocRef = doc(db, 'users', userAuth.uid);
    // console.log(`User Doc ref: ${JSON.stringify(userDocRef)}`);

    const userSnapshot = await getDoc(userDocRef);
    // console.log(userSnapshot);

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