// src/lib/data.ts

import { db } from './firebase'; // Firestore instance
import { collection, addDoc, Timestamp } from 'firebase/firestore';

/**
 * Generat kiye gaye pitch ko Firestore mein user ki ID aur EMAIL ke saath save karta hai.
 * @param userId Pitch banane wale user ki unique ID.
 * @param userEmail User ka email address.
 * @param idea User ka original idea.
 * @param pitch AI se generate kiya gaya final pitch.
 */
export const savePitchToDb = async (
    userId: string,
    userEmail: string, // <-- NEW: Email parameter add kiya
    idea: string,
    pitch: string
) => {
    try {
        await addDoc(collection(db, 'pitches'), { 
            userId: userId, 
            userEmail: userEmail, // <-- NEW: Email field store hoga
            originalIdea: idea,
            generatedPitch: pitch,
            createdAt: Timestamp.now(),
        });
        console.log("Pitch successfully saved to Firestore!");
        return true;
    } catch (e) {
        console.error("Error adding document: ", e);
        return false;
    }
};