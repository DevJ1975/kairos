import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  getFirestore,
  Firestore,
} from 'firebase/firestore';
import {
  initializeAuth,
  getAuth,
  // @ts-expect-error — getReactNativePersistence ships in firebase/auth but is
  // intentionally absent from the public type surface for RN.
  getReactNativePersistence,
  Auth,
} from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import { getStorage, FirebaseStorage } from 'firebase/storage';

const extra = Constants.expoConfig?.extra ?? {};

const firebaseConfig = {
  apiKey: extra.firebaseApiKey as string,
  authDomain: extra.firebaseAuthDomain as string,
  projectId: extra.firebaseProjectId as string,
  storageBucket: extra.firebaseStorageBucket as string,
  messagingSenderId: extra.firebaseMessagingSenderId as string,
  appId: extra.firebaseAppId as string,
};

// Prevent re-initialization on hot reload
const isFirstInit = getApps().length === 0;
const app = isFirstInit ? initializeApp(firebaseConfig) : getApp();

// Firestore with offline persistence enabled. initializeFirestore can only run
// once per app; on subsequent imports (hot reload) fall back to getFirestore.
export const db: Firestore = isFirstInit
  ? initializeFirestore(app, {
      localCache: persistentLocalCache({
        tabManager: persistentMultipleTabManager(),
      }),
    })
  : getFirestore(app);

// Auth with AsyncStorage persistence (survives app restarts). initializeAuth
// can only run once; reuse the existing instance on hot reload.
export const auth: Auth = isFirstInit
  ? initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    })
  : getAuth(app);

export const storage: FirebaseStorage = getStorage(app);

export default app;
