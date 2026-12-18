import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  onAuthStateChanged, 
  signInWithPopup, 
  signOut, 
  User as FirebaseUser 
} from 'firebase/auth';
import { doc, getDoc, setDoc, collection, getDocs, query, where } from 'firebase/firestore';
import { auth, db, googleProvider } from '../firebase';
import { UserProfile, UserRole, Vendor } from '../types';

interface AuthContextType {
  firebaseUser: FirebaseUser | null;
  userProfile: UserProfile | null;
  loading: boolean;
  signInWithGoogle: (role?: UserRole) => Promise<void>;
  demoLogin: (role: UserRole, email: string, name: string) => Promise<void>;
  mobileLogin: (mobileNumber: string) => Promise<Vendor>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchOrCreateUserProfile = async (user: FirebaseUser, defaultRole: UserRole = 'customer') => {
    try {
      const userDocRef = doc(db, 'users', user.uid);
      const userDocSnap = await getDoc(userDocRef);

      if (userDocSnap.exists()) {
        setUserProfile(userDocSnap.data() as UserProfile);
      } else {
        const newProfile: UserProfile = {
          userId: user.uid,
          email: user.email || '',
          role: defaultRole,
          displayName: user.displayName || user.email?.split('@')[0] || 'User',
          mobile: user.phoneNumber || '',
          createdAt: new Date().toISOString(),
        };
        await setDoc(userDocRef, newProfile);
        setUserProfile(newProfile);
      }
    } catch (err) {
      console.error('Error fetching user profile:', err);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user) {
        await fetchOrCreateUserProfile(user);
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async (role: UserRole = 'customer') => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      await fetchOrCreateUserProfile(result.user, role);
    } catch (err) {
      console.error('Google Sign-In error:', err);
      throw err;
    }
  };

  const demoLogin = async (role: UserRole, email: string, name: string) => {
    const mockUid = `demo_${role}_${Date.now()}`;
    const mockUser: UserProfile = {
      userId: mockUid,
      email,
      role,
      displayName: name,
      mobile: '+91 98450 11001',
      createdAt: new Date().toISOString(),
    };
    
    try {
      await setDoc(doc(db, 'users', mockUid), mockUser);
    } catch (e) {
      console.warn('Demo user doc creation warning:', e);
    }

    setUserProfile(mockUser);
    setFirebaseUser({
      uid: mockUid,
      email,
      displayName: name,
      phoneNumber: '+91 98450 11001',
    } as unknown as FirebaseUser);
  };

  const mobileLogin = async (mobileNumber: string): Promise<Vendor> => {
    const cleanInput = mobileNumber.replace(/\D/g, '').slice(-10);
    const vSnap = await getDocs(collection(db, 'vendors'));
    let matchedVendor: Vendor | null = null;

    vSnap.forEach(d => {
      const v = d.data() as Vendor;
      if (v.mobile) {
        const cleanVendorMobile = v.mobile.replace(/\D/g, '').slice(-10);
        if (cleanVendorMobile === cleanInput) {
          matchedVendor = v;
        }
      }
    });

    if (matchedVendor) {
      const vendor = matchedVendor as Vendor;
      await demoLogin('vendor', vendor.email || 'vendor@streetconnect.in', vendor.fullName);
      return vendor;
    } else {
      throw new Error('No vendor account found with this mobile number. Please click "New Vendor? Register Here" below.');
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setFirebaseUser(null);
      setUserProfile(null);
    } catch (err) {
      console.error('Sign out error:', err);
    }
  };

  const refreshProfile = async () => {
    if (firebaseUser) {
      const userDocRef = doc(db, 'users', firebaseUser.uid);
      const snap = await getDoc(userDocRef);
      if (snap.exists()) {
        setUserProfile(snap.data() as UserProfile);
      }
    }
  };

  return (
    <AuthContext.Provider value={{
      firebaseUser,
      userProfile,
      loading,
      signInWithGoogle,
      demoLogin,
      mobileLogin,
      logout,
      refreshProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
