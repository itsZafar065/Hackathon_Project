// src/context/AuthContext.tsx
'use client';

import React, { 
    createContext, 
    useContext, 
    useEffect, 
    useState, 
    ReactNode 
} from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
// Path theek kiya: lib folder src ke andar hai
import { auth } from '../lib/firebase'; 
                                        
interface AuthContextType {
  currentUser: User | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Jab bhi Auth state change hota hai (Login/Logout), yeh function chalta hai
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    // Cleanup function: jab component unmount ho, toh listener band kar do
    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    loading,
  };

  // Jab tak loading ho, toh kuch dikhaao (ya null return karo)
  if (loading) {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <h1 className="text-xl font-semibold">Loading PitchCraft...</h1>
        </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Hook to use the auth context easily
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};