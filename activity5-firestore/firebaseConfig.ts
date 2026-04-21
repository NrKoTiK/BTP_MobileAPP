// Code is from here: https://firebase.google.com/docs/firestore/quickstart
import { FirebaseOptions, initializeApp } from "firebase/app"
import { getFirestore } from "firebase/firestore"

const firebaseConfig: FirebaseOptions = {
    apiKey: "AIzaSyDDyqEeaouXHOG9VyoDD0-lhSyYIXzSqJY",
    authDomain: "student-9e6b6.firebaseapp.com",
    projectId: "student-9e6b6",
    storageBucket: "student-9e6b6.firebasestorage.app",
    messagingSenderId: "44550686465",
    appId: "1:44550686465:web:c811807778c542d29e3d00"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app)
