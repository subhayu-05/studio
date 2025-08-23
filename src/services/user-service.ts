
'use server';

import { firebaseApp } from '@/lib/firebase-config';
import { getFirestore, doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';

export const db = getFirestore(firebaseApp);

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
