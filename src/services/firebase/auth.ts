import {
  GoogleAuthProvider,
  PhoneAuthProvider,
  signInWithCredential,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signOut as firebaseSignOut,
  ApplicationVerifier,
  UserCredential,
} from 'firebase/auth';
import Constants from 'expo-constants';
import { auth } from './config';

const extra = Constants.expoConfig?.extra ?? {};

// ---- Email / password ----------------------------------------------------

export function signInWithEmail(email: string, password: string): Promise<UserCredential> {
  return signInWithEmailAndPassword(auth, email, password);
}

export async function signUpWithEmail(
  email: string,
  password: string,
  displayName?: string,
): Promise<UserCredential> {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  if (displayName) {
    await updateProfile(cred.user, { displayName });
  }
  return cred;
}

export function signOut(): Promise<void> {
  return firebaseSignOut(auth);
}

// ---- Google --------------------------------------------------------------

let googleConfigured = false;

type GoogleSigninModule = typeof import('@react-native-google-signin/google-signin');

/**
 * Lazily load the native Google Sign-In module. It is unavailable in Expo Go
 * (requires a custom dev build), so we require it on demand and surface a clear
 * error instead of crashing the whole app at import time.
 */
function loadGoogleSignin(): GoogleSigninModule {
  try {
    return require('@react-native-google-signin/google-signin') as GoogleSigninModule;
  } catch {
    throw new Error(
      'Google Sign-In is unavailable here. It requires a custom dev build (not Expo Go).',
    );
  }
}

export function configureGoogleSignin(): void {
  if (googleConfigured) return;
  const webClientId = extra.googleWebClientId as string | undefined;
  const iosClientId = extra.googleIosClientId as string | undefined;
  if (!webClientId) return; // No client IDs yet — see FIREBASE_SETUP.md
  try {
    const { GoogleSignin } = loadGoogleSignin();
    GoogleSignin.configure({ webClientId, iosClientId });
    googleConfigured = true;
  } catch {
    // Native module missing (Expo Go) — Google sign-in will report on use.
  }
}

export async function signInWithGoogle(): Promise<UserCredential> {
  const webClientId = extra.googleWebClientId as string | undefined;
  if (!webClientId) {
    throw new Error(
      'Google Sign-In is not configured. Add EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID to .env.',
    );
  }
  const { GoogleSignin } = loadGoogleSignin();
  configureGoogleSignin();
  await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
  const response = await GoogleSignin.signIn();
  const idToken = response.data?.idToken;
  if (!idToken) {
    throw new Error('Google Sign-In was cancelled or returned no ID token.');
  }
  const credential = GoogleAuthProvider.credential(idToken);
  return signInWithCredential(auth, credential);
}

// ---- Phone ---------------------------------------------------------------

/**
 * Kick off phone verification. `appVerifier` is the ref from a
 * <FirebaseRecaptchaVerifierModal>. Returns a verificationId to pair with the
 * SMS code the user receives.
 */
export function verifyPhoneNumber(
  phoneNumber: string,
  appVerifier: ApplicationVerifier,
): Promise<string> {
  const provider = new PhoneAuthProvider(auth);
  return provider.verifyPhoneNumber(phoneNumber, appVerifier);
}

export function confirmPhoneCode(
  verificationId: string,
  code: string,
): Promise<UserCredential> {
  const credential = PhoneAuthProvider.credential(verificationId, code);
  return signInWithCredential(auth, credential);
}
