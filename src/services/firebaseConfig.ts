import { initializeApp, getApps, getApp } from 'firebase/app';

import { initializeAuth } from 'firebase/auth';

// @ts-expect-error Firebase React Native export is not included in the TypeScript declarations
import { getReactNativePersistence } from 'firebase/auth';

import { getFirestore } from 'firebase/firestore';

import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyAldsTIFRiJ_og4Lr7SsU3HhC2f88iF4Bg",
  authDomain: "brainquest-5c06e.firebaseapp.com",
  projectId: "brainquest-5c06e",
  storageBucket: "brainquest-5c06e.firebasestorage.app",
  messagingSenderId: "588819602233",
  appId: "1:588819602233:web:dd8d5c9b89b138753a66e",
};

const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApp();

// Firebase Authentication with AsyncStorage
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// Firestore Database
export const db = getFirestore(app);