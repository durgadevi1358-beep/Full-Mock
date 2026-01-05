// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";
import { getFirestore} from "firebase/firestore";
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB0msrFnJnlz4gQFTq1K_QNiVG8p_uk9y0",
  authDomain: "practicepro-23cf5.firebaseapp.com",
  databaseURL: "https://practicepro-23cf5-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "practicepro-23cf5",
  storageBucket: "practicepro-23cf5.firebasestorage.app",
  messagingSenderId: "153774191173",
  appId: "1:153774191173:web:0b4c6621444a17cfb0e92c",
  measurementId: "G-V4DKSC168V"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth=getAuth(app)
const db=getFirestore(app)

export {auth,db}





