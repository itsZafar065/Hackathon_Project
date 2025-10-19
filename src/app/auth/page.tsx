// src/app/auth/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { auth } from '../../lib/firebase';
import { 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword,
    sendPasswordResetEmail
} from 'firebase/auth';

const AuthPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState('');
  const [loadingAuth, setLoadingAuth] = useState(false); 
  const [resetMessage, setResetMessage] = useState('');

  const router = useRouter();
  const { currentUser, loading } = useAuth(); 

  useEffect(() => {
    if (!loading && currentUser) {
      router.push('/dashboard');
    }
  }, [currentUser, loading, router]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setResetMessage('');
    setLoadingAuth(true);

    try {
      if (isRegistering) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (err: any) {
      setError(err.message || "Authentication failed.");
    } finally {
      setLoadingAuth(false);
    }
  };

  const handlePasswordReset = async () => {
    if (!email) {
        setError('Please enter your email to reset the password.');
        return;
    }
    setError('');
    setResetMessage('');
    setLoadingAuth(true);

    try {
        await sendPasswordResetEmail(auth, email);
        setResetMessage('Password reset link sent! Check your inbox.');
    } catch (err: any) {
        setError(err.message || 'Failed to send reset email.');
    } finally {
        setLoadingAuth(false);
    }
  };

  if (loading || currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-gray-800">
        <div className="animate-pulse text-2xl font-extrabold text-teal-600">LOADING_SYSTEM...</div>
      </div>
    );
  }

  // --- UI (MATERIAL 3 LIGHT) ---
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-2xl border border-gray-200 w-full max-w-md transition-all duration-300 hover:shadow-blue-200/50">
        
        <h2 className="text-4xl font-extrabold text-teal-600 mb-2 text-center">
          PitchCraft
        </h2>
        <p className="text-gray-500 text-center mb-8">
          {isRegistering ? 'Create your account' : 'Sign in to continue'}
        </p>

        <form onSubmit={handleAuth} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500 transition shadow-inner"
              placeholder="user@example.com"
              disabled={loadingAuth}
            />
          </div>
          
          {!resetMessage && (
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required={!isRegistering}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500 transition shadow-inner"
                placeholder="••••••••"
                disabled={loadingAuth}
              />
            </div>
          )}

          {error && <p className="text-red-500 text-sm font-medium text-center mt-3 p-2 bg-red-100 rounded-md">{error}</p>}
          {resetMessage && <p className="text-green-600 text-sm font-semibold text-center mt-3 p-2 bg-green-100 rounded-md">{resetMessage}</p>}


          <div className="flex justify-between items-center pt-2">
            <button
                type="button"
                onClick={handlePasswordReset}
                className="text-sm font-medium text-blue-600 hover:text-blue-700 transition disabled:opacity-50"
                disabled={loadingAuth || isRegistering}
            >
                Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            // M3 Primary Button
            className="w-full py-3 bg-blue-600 text-white font-semibold rounded-full shadow-lg shadow-blue-500/40 hover:bg-blue-700 transition transform hover:scale-[1.01] active:scale-95 disabled:bg-gray-400 flex items-center justify-center text-lg mt-6"
            disabled={loadingAuth || !!resetMessage}
          >
            {loadingAuth ? (
              <span className="flex items-center"><svg className="animate-spin h-5 w-5 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> Processing...</span>
            ) : (isRegistering ? 'Create Account' : 'Sign In')}
          </button>
        </form>

        <p className="mt-8 text-center text-gray-500">
          {isRegistering ? "Already have an account? " : "Don't have an account? "}
          <button
            onClick={() => {
                setIsRegistering(!isRegistering);
                setError('');
                setResetMessage('');
            }}
            className="text-teal-600 hover:text-teal-700 font-semibold hover:underline transition"
            disabled={loadingAuth}
          >
            {isRegistering ? 'Sign In' : 'Register'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthPage;