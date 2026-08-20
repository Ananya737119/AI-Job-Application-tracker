require("dotenv").config();

const admin = require("firebase-admin");

/* =========================================
   CHECK REQUIRED ENV VARIABLES
========================================= */

const requiredVariables = [
  "FIREBASE_PROJECT_ID",
  "FIREBASE_CLIENT_EMAIL",
  "FIREBASE_PRIVATE_KEY"
];

const missingVariables =
  requiredVariables.filter(
    (variable) => !process.env[variable]
  );

if (missingVariables.length > 0) {

  console.error(
    "❌ Missing Firebase environment variables:"
  );

  console.error(
    missingVariables.join(", ")
  );

  throw new Error(
    "Firebase configuration is incomplete"
  );
}


/* =========================================
   PREVENT DUPLICATE INITIALIZATION
========================================= */

if (!admin.apps.length) {

  try {

    /*
      Important:
      Firebase private key often contains
      escaped \\n characters inside .env.

      Convert them back to real new lines.
    */

    const privateKey =
      process.env.FIREBASE_PRIVATE_KEY
        .replace(/\\n/g, "\n");


    admin.initializeApp({

      credential:
        admin.credential.cert({

          projectId:
            process.env.FIREBASE_PROJECT_ID,

          clientEmail:
            process.env.FIREBASE_CLIENT_EMAIL,

          privateKey:
            privateKey

        })

    });


    console.log(
      "✅ Firebase Admin initialized successfully"
    );

  } catch (error) {

    console.error(
      "❌ Firebase Admin initialization failed:"
    );

    console.error(
      error.message
    );

    throw error;
  }

}


/* =========================================
   FIREBASE SERVICES
========================================= */

const db =
  admin.firestore();

const auth =
  admin.auth();


/* =========================================
   EXPORT
========================================= */

module.exports = {
  admin,
  db,
  auth
};