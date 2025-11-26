import { db } from './firebase';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { HistoryItem } from '../types';

export const saveHistoryItem = async (userId: string, original: string, enhanced: string, mode: string) => {
    if (!userId) return;
    try {
        await addDoc(collection(db, 'users', userId, 'prompts'), {
            originalPrompt: original,
            enhancedPrompt: enhanced,
            mode: mode,
            createdAt: serverTimestamp()
        });
    } catch (error) {
        console.error("Error saving history:", error);
    }
};

export const subscribeToHistory = (userId: string, callback: (items: HistoryItem[]) => void) => {
    if (!userId) return () => {};
    
    const q = query(
        collection(db, 'users', userId, 'prompts'), 
        orderBy('createdAt', 'desc')
    );

    return onSnapshot(q, (snapshot) => {
        const items = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        })) as HistoryItem[];
        callback(items);
    });
};