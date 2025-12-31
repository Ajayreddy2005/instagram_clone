import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getDatabase } from "firebase/database";


const firebaseConfig = {
    apiKey: "AIzaSyDkWFIhawMf-gQO1xzPQyx1H-oSLagB0Bk",
    authDomain: "insta-clone-b1895.firebaseapp.com",
    databaseURL: "https://insta-clone-b1895-default-rtdb.firebaseio.com",
    projectId: "insta-clone-b1895",
    storageBucket: "insta-clone-b1895.firebasestorage.app",
    messagingSenderId: "1077115125872",
    appId: "1:1077115125872:web:1854d112365c3cb369f4b5"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);
const firestore = getFirestore(app);
const storage = getStorage(app);

export { app, auth, database, firestore, storage };