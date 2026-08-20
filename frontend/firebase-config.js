/* =========================================
   AI JOB APPLICATION TRACKER
   Firebase Web Configuration
========================================= */

import { initializeApp } from
  "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";

import {
  getAuth,
  onAuthStateChanged,
  signOut
} from
  "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";


/* =========================================
   FIREBASE CONFIG
========================================= */

const firebaseConfig = {

  apiKey:
    "YOUR_FIREBASE_API_KEY",

  authDomain:
    "YOUR_PROJECT_ID.firebaseapp.com",

  projectId:
    "YOUR_PROJECT_ID",

  storageBucket:
    "YOUR_PROJECT_ID.firebasestorage.app",

  messagingSenderId:
    "YOUR_MESSAGING_SENDER_ID",

  appId:
    "YOUR_FIREBASE_APP_ID"

};


/* =========================================
   INITIALIZE FIREBASE
========================================= */

const app =
  initializeApp(firebaseConfig);


/* =========================================
   FIREBASE AUTH
========================================= */

const auth =
  getAuth(app);


/* =========================================
   AUTH STATE LISTENER
========================================= */

function watchAuthState(callback) {

  return onAuthStateChanged(
    auth,
    (user) => {

      if (typeof callback === "function") {

        callback(user);

      }

    }
  );

}


/* =========================================
   LOGOUT
========================================= */

async function logoutUser() {

  try {

    await signOut(auth);

    window.location.href =
      "login.html";

  } catch (error) {

    console.error(
      "Logout failed:",
      error
    );

    alert(
      "Unable to logout. Please try again."
    );

  }

}


/* =========================================
   EXPORT
========================================= */

export {
  app,
  auth,
  watchAuthState,
  logoutUser
};