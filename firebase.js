
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
    authDomain: "interviewbuddy-adbef.firebaseapp.com",
    projectId: "interviewbuddy-adbef",
    storageBucket: "interviewbuddy-adbef.firebasestorage.app",
    messagingSenderId: "497034573772",
    appId: "1:497034573772:web:037d261409d344bbb7cf69"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()
provider.setCustomParameters({ prompt: "select_account" });
export {auth , provider}