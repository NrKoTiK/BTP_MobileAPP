// Code is from here: https://firebase.google.com/docs/firestore/quickstart
import { FirebaseOptions, initializeApp } from "firebase/app"
import { getFirestore } from "firebase/firestore"

const firebaseConfig: FirebaseOptions = {
    apiKey: "AIzaSyDhfigiCW7N_EDFK3w0k8MyES1ebEh5HVg",
    authDomain: "book-2b9f8.firebaseapp.com",
    projectId: "book-2b9f8",
    storageBucket: "book-2b9f8.firebasestorage.app",
    messagingSenderId: "453689925926",
    appId: "1:453689925926:web:d49e194ba6963272e4e1e7"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app)
