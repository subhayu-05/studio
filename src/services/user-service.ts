
'use server';

import { firebaseApp } from '@/lib/firebase-config';
import { getFirestore, doc, setDoc, getDoc, serverTimestamp, collection, getDocs, query, where, limit, orderBy } from 'firebase/firestore';

const db = getFirestore(firebaseApp);

export async function saveUserData(userId: string, data: any) {
  const userRef = doc(db, 'users', userId);
  return await setDoc(userRef, {
    ...data,
    updatedAt: serverTimestamp(),
    createdAt: data.createdAt || serverTimestamp(),
  }, { merge: true });
}

export async function getUserData(userId: string) {
    const userRef = doc(db, 'users', userId);
    const docSnap = await getDoc(userRef);

    if (docSnap.exists()) {
        return docSnap.data();
    } else {
        return null;
    }
}

export async function getDailyTip() {
    try {
        const tipsCollection = collection(db, 'dailyTips');
        // Firestore security rules for collection queries are restrictive.
        // Fetching all documents and then picking one randomly on the server
        // is more compatible with the security model than attempting a random query.
        const querySnapshot = await getDocs(tipsCollection);
        if (!querySnapshot.empty) {
            const tips = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            const randomIndex = Math.floor(Math.random() * tips.length);
            return tips[randomIndex];
        }
        return null;
    } catch (error) {
        console.error("Error fetching daily tip: ", error);
        return null;
    }
}

export async function getUpcomingSession(userId: string) {
     try {
        // Querying a subcollection for sessions is more secure and scalable.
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
            return { id: doc.id, ...doc.data() };
        }
        return null;
    } catch (error) {
        console.error("Error fetching upcoming session: ", error);
        return null;
    }
}

