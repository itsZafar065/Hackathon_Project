// src/app/dashboard/page.tsx
'use client';

import { useAuth } from '../../context/AuthContext'; 
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react'; 
import { signOut } from 'firebase/auth';
import { auth } from '../../lib/firebase'; 
import { generatePitch } from '../../lib/gemini'; 
import { savePitchToDb } from '../../lib/data'; 
import { marked } from 'marked'; 
// ULTIMATE LIGHT UI: Material 3 (M3) Inspired - Clean, Professional, and Modern

const DashboardPage = () => {
  const { currentUser, loading } = useAuth();
  const router = useRouter();

  const [idea, setIdea] = useState('');
  const [pitch, setPitch] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  // Redirect Logic
  useEffect(() => {
    if (!loading && !currentUser) {
      router.push('/auth');
    }
  }, [currentUser, loading, router]);

  // Pitch Generation Handler
  const handleGeneratePitch = async () => {
    if (!idea.trim() || !currentUser || !currentUser.email) return; 

    setIsGenerating(true);
    setPitch('');
    
    const generatedPitch = await generatePitch(idea);
    setPitch(generatedPitch);

    if (generatedPitch && generatedPitch.toLowerCase().indexOf("error generating pitch") === -1) {
        await savePitchToDb(
            currentUser.uid,
            currentUser.email,
            idea,
            generatedPitch
        );
    }
    
    setIsGenerating(false);
  };

  // Logout Function
  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push('/auth'); 
    } catch (error) {
      console.error("Logout failed:", error);
      alert("Logout failed.");
    }
  };
  
  if (loading) {
    return (
        // Light theme loading screen
        <div className="min-h-screen flex items-center justify-center bg-white text-gray-800">
            <div className="animate-pulse text-2xl font-extrabold text-teal-600">LOADING_SYSTEM...</div>
        </div>
    );
  }
  if (!currentUser) {
      return null; 
  }

  // --- UI (MAIN COMPONENT - MATERIAL 3 LIGHT) ---
  return (
    // Soft, light background with subtle texture
    <div className="min-h-screen bg-gray-100 p-6 sm:p-12 text-gray-800">
      
      <div className="max-w-5xl mx-auto">

        {/* Header Section */}
        <header className="flex justify-between items-center mb-10 pb-4 border-b-2 border-teal-100">
          <h1 className="text-4xl font-extrabold text-teal-600 tracking-tight transition duration-500 hover:text-blue-600">
            PitchCraft AI
          </h1>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-500 hidden sm:inline-block">User: <span className="font-semibold text-blue-600">{currentUser.email}</span></span>
            <button 
              onClick={handleLogout}
              // M3 style elevated button
              className="px-5 py-2 bg-red-500 text-white font-medium rounded-lg shadow-md hover:bg-red-600 transition duration-300 transform hover:scale-[1.03] border border-red-600"
            >
              Logout
            </button>
          </div>
        </header>

        {/* Welcome Message */}
        <p className="text-xl font-light text-gray-600 mb-8 border-l-4 border-blue-400 pl-4">
            Welcome! Enter your product description to receive a structured and compelling pitch deck.
        </p>

        {/* Input Card (Elevated M3 Card) */}
        <div className="bg-white p-8 rounded-2xl shadow-xl mb-10 border border-gray-200 transition duration-300 hover:shadow-2xl hover:shadow-blue-200/50">
          <h2 className="text-3xl font-bold mb-6 text-teal-600">
            1. Describe Your Vision
          </h2>
          <textarea
            // M3 style filled text field
            className="w-full p-4 border border-gray-300 rounded-lg bg-gray-50 text-gray-800 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500 transition duration-300 shadow-inner resize-none text-base"
            rows={7}
            placeholder="e.g., An app that uses machine learning to create personalized workout plans based on a user's recovery rate and sleep data."
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            disabled={isGenerating}
          />
          <button
            onClick={handleGeneratePitch}
            disabled={!idea.trim() || isGenerating}
            // M3 style primary button with subtle glow on hover
            className="mt-6 w-full sm:w-auto px-12 py-3 bg-blue-600 text-white font-semibold rounded-full shadow-lg shadow-blue-500/40 hover:bg-blue-700 transition-all duration-300 transform hover:scale-[1.03] hover:shadow-xl hover:shadow-blue-500/50 active:scale-95 disabled:bg-gray-400 disabled:shadow-none flex items-center justify-center text-xl space-x-3"
          >
            {isGenerating ? (
              <>
                <svg className="animate-spin h-6 w-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 4V0L8 4h8l-4-4zM12 20v4l4-4h-8l4 4zM4 12H0l4-4v8l-4-4zM20 12h4l-4 4v-8l4 4z"/></svg>
                <span>Generating Pitch...</span>
              </>
            ) : (
                <>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/></svg>
                  <span>Generate Pitch Deck</span>
                </>
            )}
          </button>
        </div>

        {/* Pitch Output Card (Elevated M3 Card) */}
        {pitch && (
          <div className="bg-white p-8 rounded-2xl shadow-xl border-l-8 border-teal-500 transition-all duration-500">
            <h2 className="text-3xl font-extrabold mb-6 text-teal-600">
              2. Final Pitch Output
            </h2>
            <div 
              // Better typography and readable structure for light background
              className="prose max-w-none text-gray-700 leading-relaxed text-lg"
              dangerouslySetInnerHTML={{ __html: marked.parse(pitch) as string }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;