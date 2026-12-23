'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { auth, db, logOutUser, signInWithGoogle } from '@/lib/firebase/client';
import { handleFirestoreError, OperationType } from '@/lib/firebase/firestoreErrors';
import type { Locale } from '@/lib/domain/types';

interface FirebaseContextValue {
  user: User | null;
  authReady: boolean;
  signingIn: boolean;
  authError: string | null;
  signIn: () => Promise<void>;
  logOut: () => Promise<void>;
  syncPreferredLocale: (locale: Locale) => Promise<void>;
}

const FirebaseContext = createContext<FirebaseContextValue | null>(null);

export function FirebaseProvider({
  children,
  defaultLocale,
}: {
  children: React.ReactNode;
  defaultLocale: Locale;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  const ensureUserProfile = useCallback(
    async (signedInUser: User, preferredLocale: Locale) => {
      if (!signedInUser.email || !signedInUser.emailVerified) return;
      const userPath = `users/${signedInUser.uid}`;
      const userRef = doc(db, 'users', signedInUser.uid);

      try {
        const snap = await getDoc(userRef);
        if (!snap.exists()) {
          await setDoc(userRef, {
            ownerId: signedInUser.uid,
            displayName: (signedInUser.displayName || signedInUser.email.split('@')[0] || 'Customer').slice(0, 120),
            email: signedInUser.email.slice(0, 254),
            ...(signedInUser.photoURL ? { photoURL: signedInUser.photoURL.slice(0, 500) } : {}),
            preferredLocale,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, userPath);
      }
    },
    []
  );

  const signIn = useCallback(async () => {
    setAuthError(null);
    setSigningIn(true);
    try {
      const cred = await signInWithGoogle();
      if (cred.user) {
        await ensureUserProfile(cred.user, defaultLocale);
      }
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in failed.');
    } finally {
      setSigningIn(false);
    }
  }, [defaultLocale, ensureUserProfile]);

  const logOut = useCallback(async () => {
    await logOutUser();
  }, []);

  const syncPreferredLocale = useCallback(
    async (locale: Locale) => {
      if (!user || !user.email || !user.emailVerified) return;
      const userPath = `users/${user.uid}`;
      const userRef = doc(db, 'users', user.uid);
      try {
        const snap = await getDoc(userRef);
        if (!snap.exists()) {
          await setDoc(userRef, {
            ownerId: user.uid,
            displayName: (user.displayName || user.email.split('@')[0] || 'Customer').slice(0, 120),
            email: user.email.slice(0, 254),
            ...(user.photoURL ? { photoURL: user.photoURL.slice(0, 500) } : {}),
            preferredLocale: locale,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          return;
        }
        if (snap.data().preferredLocale === locale) return;
        await updateDoc(userRef, {
          preferredLocale: locale,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, userPath);
      }
    },
    [user]
  );

  const value = useMemo<FirebaseContextValue>(
    () => ({
      user,
      authReady,
      signingIn,
      authError,
      signIn,
      logOut,
      syncPreferredLocale,
    }),
    [user, authReady, signingIn, authError, signIn, logOut, syncPreferredLocale]
  );

  return <FirebaseContext.Provider value={value}>{children}</FirebaseContext.Provider>;
}

export function useFirebase(): FirebaseContextValue {
  const ctx = useContext(FirebaseContext);
  if (!ctx) {
    throw new Error('useFirebase must be used inside FirebaseProvider');
  }
  return ctx;
}
