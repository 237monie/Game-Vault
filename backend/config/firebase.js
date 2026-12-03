// Firebase Configuration
// This file connects to your Firebase project

const admin = require('firebase-admin');
require('dotenv').config();

// Initialize Firebase Admin SDK
// You'll need to download your service account key from Firebase Console
// and add it to a serviceAccountKey.json file in the config folder

try {
  admin.initializeApp({
    credential: admin.credential.cert(require('./serviceAccountKey.json')),
    databaseURL: process.env.FIREBASE_DATABASE_URL
  });

  console.log('Firebase initialized successfully');
} catch (error) {
  console.log('Firebase warning:', error.message);
  console.log('Firebase will be initialized when serviceAccountKey.json is added');
}

const db = admin.firestore();
const auth = admin.auth();

module.exports = {
  admin,
  db,
  auth
};
