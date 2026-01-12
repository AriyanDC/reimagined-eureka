// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDGOX2FlOTaXzDn3PuRavugHsnFgiTFnZk",
    authDomain: "pixelbridge-app.firebaseapp.com",
    projectId: "pixelbridge-app",
    storageBucket: "pixelbridge-app.firebasestorage.app",
    messagingSenderId: "139558461408",
    appId: "1:139558461408:web:e103e578f58ca1a5e8d585",
    measurementId: "G-WMHNKXVZ61"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export {app, analytics};