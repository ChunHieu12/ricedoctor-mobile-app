// Import the functions you need from the SDKs you need
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";
// import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDeReFmTHyHPvT4VsMWLDPS2v7xx9wxkCc",
    authDomain: "ricedoctor-bce93.firebaseapp.com",
    projectId: "ricedoctor-bce93",
    storageBucket: "ricedoctor-bce93.firebasestorage.app",
    messagingSenderId: "550631014224",
    appId: "1:550631014224:web:e5e1811b36e6ada2ebf655",
    measurementId: "G-GFXNFJLLX7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage)
})
export const db = getFirestore(app);
// const analytics = getAnalytics(app);