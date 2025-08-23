
'use server';

import { firebaseApp } from '@/lib/firebase-config';
import { getFirestore, doc, setDoc, getDoc, serverTimestamp, collection, getDocs, query, where, limit, orderBy } from 'firebase/firestore';

const db = getFirestore(firebaseApp);

export async function saveUserData(userId: string, data: any) {
  const userRef = doc(db, 'users', userId);
  // Ensure createdAt is only set once
  const docSnap = await getDoc(userRef);
  const existingData = docSnap.exists() ? docSnap.data() : {};

  return await setDoc(userRef, {
    ...data,
    updatedAt: serverTimestamp(),
    createdAt: existingData.createdAt || serverTimestamp(),
  }, { merge: true });
}

export async function getUserData(userId: string) {
    const userRef = doc(db, 'users', userId);
    const docSnap = await getDoc(userRef);

    if (docSnap.exists()) {
        const data = docSnap.data();
        // Convert Firestore Timestamps to serializable strings if they exist
        if (data.updatedAt) {
          data.updatedAt = data.updatedAt.toDate().toISOString();
        }
        if (data.createdAt) {
          data.createdAt = data.createdAt.toDate().toISOString();
        }
        return data;
    } else {
        return null;
    }
}

export async function getDailyTip() {
    try {
        const tipsCollection = collection(db, 'dailyTips');
        const querySnapshot = await getDocs(tipsCollection);
        if (!querySnapshot.empty) {
            const tips = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            const randomIndex = Math.floor(Math.random() * tips.length);
            return tips[randomIndex];
        }
        // If no tips exist, create a default one.
        // This is a failsafe for development.
        const defaultTipRef = doc(db, 'dailyTips', 'initial-tip');
        const defaultTip = { text: 'The secret of getting ahead is getting started.' };
        await setDoc(defaultTipRef, defaultTip);
        return { id: 'initial-tip', ...defaultTip };

    } catch (error) {
        console.error("Error fetching daily tip: ", error);
        // Return a default tip on error to prevent app crash
        return { id: 'error-tip', text: 'Embrace the journey of self-discovery. Every step forward is a victory.' };
    }
}


export async function getUpcomingSession(userId: string) {
     try {
        const sessionsCollection = collection(db, 'users', userId, 'sessions');
        const q = query(
            sessionsCollection,
            where('dateTime', '>', new Date()),
            orderBy('dateTime', 'asc'),
            limit(1)
        );
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
            const doc = querySnapshot.docs[0];
            const data = doc.data();
             // Convert Firestore Timestamps to serializable strings
            if (data.dateTime) {
                data.dateTime = data.dateTime.toDate().toISOString();
            }
            return { id: doc.id, ...data };
        }
        return null;
    } catch (error) {
        console.error("Error fetching upcoming session: ", error);
        return null;
    }
}
