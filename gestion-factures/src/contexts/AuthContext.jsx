import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  createUserWithEmailAndPassword,
} from 'firebase/auth';
import { auth } from '../services/firebase';
import { fetchMe, syncUserProfile } from '../services/userService';
import { Box, CircularProgress } from '@mui/material';

const AuthContext = createContext(null);

function mapRole(apiRole) {
  if (!apiRole) return 'user';
  return String(apiRole).toLowerCase() === 'admin' ? 'admin' : 'user';
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth doit être utilisé à l'intérieur de AuthProvider");
  }
  return context;
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);
  const profileLoadedForRef = useRef(null);

  const getIdToken = useCallback(async () => {
    if (!auth.currentUser) return null;
    return auth.currentUser.getIdToken();
  }, []);

  const loadProfile = useCallback(async (user) => {
    const firebaseUser = user ?? auth.currentUser;
    if (!firebaseUser) {
      setUserProfile(null);
      setUserRole(null);
      profileLoadedForRef.current = null;
      return null;
    }
    try {
      await firebaseUser.getIdToken(true);
      const profile = await fetchMe();
      setUserProfile(profile);
      setUserRole(mapRole(profile.role));
      profileLoadedForRef.current = firebaseUser.uid;
      return profile;
    } catch (err) {
      console.warn('Profil API non chargé:', err?.message);
      setUserProfile(null);
      setUserRole('user');
      profileLoadedForRef.current = firebaseUser.uid;
      return null;
    }
  }, []);

  useEffect(() => {
    window.__getFirebaseIdToken = getIdToken;
    return () => {
      delete window.__getFirebaseIdToken;
    };
  }, [getIdToken]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        if (profileLoadedForRef.current !== user.uid) {
          await loadProfile(user);
        }
      } else {
        setUserProfile(null);
        setUserRole(null);
        profileLoadedForRef.current = null;
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [loadProfile]);

  async function login(email, password) {
    setLoading(true);
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      setCurrentUser(cred.user);
      await loadProfile(cred.user);
      return cred;
    } finally {
      setLoading(false);
    }
  }

  async function logout() {
    setLoading(true);
    try {
      profileLoadedForRef.current = null;
      setUserProfile(null);
      setUserRole(null);
      setCurrentUser(null);
      await signOut(auth);
    } finally {
      setLoading(false);
    }
  }

  async function register(email, password, nom) {
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      setCurrentUser(userCredential.user);
      await userCredential.user.getIdToken();
      await syncUserProfile({ nom });
      await loadProfile(userCredential.user);
      return userCredential;
    } finally {
      setLoading(false);
    }
  }

  const value = {
    currentUser,
    userProfile,
    userRole,
    loading,
    login,
    logout,
    register,
    getIdToken,
    refreshProfile: () => loadProfile(currentUser),
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress />
      </Box>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
