import { initializeApp } from 'firebase/app';
import {
    EmailAuthProvider,
    createUserWithEmailAndPassword,
    getAuth,
    GoogleAuthProvider,
    linkWithCredential,
    reauthenticateWithCredential,
    signInWithCustomToken,
    signInWithEmailAndPassword,
    signInWithPopup,
    updatePassword
} from 'firebase/auth';

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

// if (process.env.NODE_ENV === 'development') {
//     connectAuthEmulator(auth, 'http://172.20.10.2:9099');
// }

const googleProvider = new GoogleAuthProvider();

export {
    auth,
    EmailAuthProvider,
    createUserWithEmailAndPassword,
    googleProvider,
    linkWithCredential,
    reauthenticateWithCredential,
    signInWithCustomToken,
    signInWithEmailAndPassword,
    signInWithPopup,
    updatePassword
};
