import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  type User
} from 'firebase/auth';
import { auth } from '../firebase/config';

interface AuthContextType {
  currentUser: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  function register(email: string, password: string) {
    // 데모 모드: 실제 Firebase 없이도 테스트 가능
    if (import.meta.env.VITE_FIREBASE_API_KEY === "demo-api-key") {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          // 데모 사용자 생성
          const demoUser = {
            uid: 'demo-' + Date.now(),
            email: email,
            displayName: email.split('@')[0],
            emailVerified: true
          };
          setCurrentUser(demoUser as any);
          resolve();
        }, 1000);
      });
    }
    return createUserWithEmailAndPassword(auth, email, password);
  }

  function login(email: string, password: string) {
    // 데모 모드: 실제 Firebase 없이도 테스트 가능
    if (import.meta.env.VITE_FIREBASE_API_KEY === "demo-api-key") {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          // 데모 사용자 로그인
          const demoUser = {
            uid: 'demo-' + Date.now(),
            email: email,
            displayName: email.split('@')[0],
            emailVerified: true
          };
          setCurrentUser(demoUser as any);
          resolve();
        }, 1000);
      });
    }
    return signInWithEmailAndPassword(auth, email, password);
  }

  function logout() {
    return signOut(auth);
  }

  function loginWithGoogle() {
    // 데모 모드: 실제 Firebase 없이도 테스트 가능
    if (import.meta.env.VITE_FIREBASE_API_KEY === "demo-api-key") {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          // 데모 Google 사용자 생성
          const demoUser = {
            uid: 'demo-google-' + Date.now(),
            email: 'demo@gmail.com',
            displayName: 'Demo User',
            emailVerified: true
          };
          setCurrentUser(demoUser as any);
          resolve();
        }, 1000);
      });
    }
    
    const provider = new GoogleAuthProvider();
    // 구글 로그인 옵션 설정
    provider.addScope('email');
    provider.addScope('profile');
    provider.setCustomParameters({
      prompt: 'select_account'
    });
    return signInWithPopup(auth, provider);
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    login,
    register,
    logout,
    loginWithGoogle,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
} 