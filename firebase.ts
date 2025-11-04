import { initializeApp, getApp, FirebaseApp } from "firebase/app";
import { getFirestore, Firestore } from "firebase/firestore";

export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

let app: FirebaseApp;
let db: Firestore;

export const initializeFirebase = (config: FirebaseConfig) => {
  try {
    app = getApp("default");
  } catch (e) {
    app = initializeApp(config, "default");
  }
  db = getFirestore(app);
  return { app, db };
};
