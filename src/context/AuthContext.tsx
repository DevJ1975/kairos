import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, onAuthStateChanged, ApplicationVerifier } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../services/firebase/config';
import { PATHS } from '../services/firebase/paths';
import {
  signInWithEmail,
  signUpWithEmail,
  signInWithGoogle as svcSignInWithGoogle,
  verifyPhoneNumber as svcVerifyPhoneNumber,
  confirmPhoneCode as svcConfirmPhoneCode,
  signOut as svcSignOut,
  configureGoogleSignin,
} from '../services/firebase/auth';

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, displayName?: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  verifyPhone: (phoneNumber: string, appVerifier: ApplicationVerifier) => Promise<string>;
  confirmPhoneCode: (verificationId: string, code: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

/**
 * Create the Firestore user document if missing, and keep light profile fields
 * fresh. `plan` and `createdAt` are only seeded on first write (merge), never
 * overwritten on subsequent sign-ins.
 */
async function ensureUserDocument(user: User): Promise<void> {
  await setDoc(
    doc(db, PATHS.user(user.uid)),
    {
      uid: user.uid,
      email: user.email ?? '',
      displayName: user.displayName ?? '',
      plan: 'free',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    },
    { mergeFields: ['uid', 'email', 'displayName', 'updatedAt'] },
  );
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    configureGoogleSignin();
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setLoading(false);
      if (nextUser) {
        // Fire-and-forget; failure here must not block the auth gate.
        ensureUserDocument(nextUser).catch(() => undefined);
      }
    });
    return unsubscribe;
  }, []);

  const signIn = async (email: string, password: string) => {
    await signInWithEmail(email, password);
  };

  const signUp = async (email: string, password: string, displayName?: string) => {
    await signUpWithEmail(email, password, displayName);
  };

  const signInWithGoogle = async () => {
    await svcSignInWithGoogle();
  };

  const verifyPhone = (phoneNumber: string, appVerifier: ApplicationVerifier) =>
    svcVerifyPhoneNumber(phoneNumber, appVerifier);

  const confirmPhoneCode = async (verificationId: string, code: string) => {
    await svcConfirmPhoneCode(verificationId, code);
  };

  const signOut = async () => {
    await svcSignOut();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signIn,
        signUp,
        signInWithGoogle,
        verifyPhone,
        confirmPhoneCode,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
