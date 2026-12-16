import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  getAuth,
  initializeAuth,
  // @ts-ignore: 
  getReactNativePersistence,
  type Auth,
} from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: 'AIzaSyAEQhvaXZELuYqGW4j1uc7aAO5bmQPrrtw',
  authDomain: 'klon-704f0.firebaseapp.com',
  projectId: 'klon-704f0',
  storageBucket: 'klon-704f0.firebasestorage.app',
  messagingSenderId: '916396457881',
  appId: '1:916396457881:web:a76ec9ba0bc623ca36dd08',
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

function createAuthInstance(): Auth {
  try {
    return initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch {
    
    return getAuth(app);
  }
}

export const auth: Auth = createAuthInstance();