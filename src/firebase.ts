import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithPopup, 
  GoogleAuthProvider, 
  onAuthStateChanged, 
  User, 
  signOut 
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  deleteDoc, 
  doc, 
  setDoc, 
  getDoc,
  orderBy
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import { SavedChat, Consultation, UserProgress } from './types';

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

const provider = new GoogleAuthProvider();
// Add required Google Workspace scopes for Docs and Drive
provider.addScope('https://www.googleapis.com/auth/documents');
provider.addScope('https://www.googleapis.com/auth/drive.file');

let isSigningIn = false;
let cachedAccessToken: string | null = null;

// Initialize auth state listener. Call this on app load.
export const initAuth = (
  onAuthSuccess?: (user: User, token: string | null) => void,
  onAuthFailure?: () => void
) => {
  return onAuthStateChanged(auth, async (user: User | null) => {
    if (user) {
      // In a real application we would check if there is a cached token or refresh it
      // For this applet, since we require the user to log in to get the oauth token initially,
      // if we have a cachedAccessToken, we return it, or they can re-login to get it for Google Docs features.
      if (onAuthSuccess) {
        onAuthSuccess(user, cachedAccessToken);
      }
    } else {
      cachedAccessToken = null;
      if (onAuthFailure) onAuthFailure();
    }
  });
};

// Must be called from a button click or user interaction
export const googleSignIn = async (): Promise<{ user: User; accessToken: string | null } | null> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    cachedAccessToken = credential?.accessToken || null;
    return { user: result.user, accessToken: cachedAccessToken };
  } catch (error: any) {
    console.error('Sign in error:', error);
    throw error;
  } finally {
    isSigningIn = false;
  }
};

export const getAccessToken = (): string | null => {
  return cachedAccessToken;
};

export const setAccessToken = (token: string | null) => {
  cachedAccessToken = token;
};

export const googleSignOut = async () => {
  await signOut(auth);
  cachedAccessToken = null;
};

// --- Firestore Helpers ---

// Saved Chats
export const saveChat = async (userId: string, title: string, messages: any[]): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'saved_chats'), {
      userId,
      title,
      messages,
      timestamp: new Date().toISOString()
    });
    return docRef.id;
  } catch (e) {
    console.error('Error saving chat:', e);
    throw e;
  }
};

export const getSavedChats = async (userId: string): Promise<SavedChat[]> => {
  try {
    const q = query(
      collection(db, 'saved_chats'), 
      where('userId', '==', userId),
      orderBy('timestamp', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const chats: SavedChat[] = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      chats.push({
        id: doc.id,
        userId: data.userId,
        title: data.title,
        messages: data.messages,
        timestamp: data.timestamp
      });
    });
    return chats;
  } catch (e) {
    console.error('Error getting chats:', e);
    // Fallback if index is building or queries fail
    const q = query(collection(db, 'saved_chats'), where('userId', '==', userId));
    const querySnapshot = await getDocs(q);
    const chats: SavedChat[] = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      chats.push({
        id: doc.id,
        userId: data.userId,
        title: data.title,
        messages: data.messages,
        timestamp: data.timestamp
      });
    });
    return chats.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
  }
};

export const deleteChat = async (chatId: string) => {
  try {
    await deleteDoc(doc(db, 'saved_chats', chatId));
  } catch (e) {
    console.error('Error deleting chat:', e);
    throw e;
  }
};

// Book consultations
export const saveConsultation = async (consultation: Omit<Consultation, 'id' | 'createdAt'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'consultations'), {
      ...consultation,
      createdAt: new Date().toISOString()
    });
    return docRef.id;
  } catch (e) {
    console.error('Error booking consultation:', e);
    throw e;
  }
};

export const getConsultations = async (userId: string): Promise<Consultation[]> => {
  try {
    const q = query(collection(db, 'consultations'), where('userId', '==', userId));
    const querySnapshot = await getDocs(q);
    const consultations: Consultation[] = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      consultations.push({
        id: doc.id,
        userId: data.userId,
        lawyerId: data.lawyerId,
        lawyerName: data.lawyerName,
        date: data.date,
        time: data.time,
        type: data.type,
        status: data.status,
        notes: data.notes,
        createdAt: data.createdAt
      });
    });
    return consultations.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch (e) {
    console.error('Error getting consultations:', e);
    return [];
  }
};

// User progress / Bookmarks
export const getUserProgress = async (userId: string): Promise<UserProgress> => {
  try {
    const docRef = doc(db, 'user_progress', userId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data() as UserProgress;
    } else {
      const initialProgress: UserProgress = {
        userId,
        bookmarkedArticles: [],
        learningPoints: 10 // starting bonus
      };
      await setDoc(docRef, initialProgress);
      return initialProgress;
    }
  } catch (e) {
    console.error('Error getting user progress:', e);
    return { userId, bookmarkedArticles: [], learningPoints: 0 };
  }
};

export const toggleBookmark = async (userId: string, categoryId: string): Promise<string[]> => {
  try {
    const progress = await getUserProgress(userId);
    let updatedBookmarks = [...progress.bookmarkedArticles];
    let pointsChange = 0;
    
    if (updatedBookmarks.includes(categoryId)) {
      updatedBookmarks = updatedBookmarks.filter(id => id !== categoryId);
      pointsChange = -5;
    } else {
      updatedBookmarks.push(categoryId);
      pointsChange = 10; // earn points for bookmarking/saving to study later!
    }
    
    const docRef = doc(db, 'user_progress', userId);
    await setDoc(docRef, {
      userId,
      bookmarkedArticles: updatedBookmarks,
      learningPoints: Math.max(0, progress.learningPoints + pointsChange)
    }, { merge: true });
    
    return updatedBookmarks;
  } catch (e) {
    console.error('Error toggling bookmark:', e);
    throw e;
  }
};

export const addLearningPoints = async (userId: string, points: number): Promise<number> => {
  try {
    const progress = await getUserProgress(userId);
    const newPoints = progress.learningPoints + points;
    const docRef = doc(db, 'user_progress', userId);
    await setDoc(docRef, { learningPoints: newPoints }, { merge: true });
    return newPoints;
  } catch (e) {
    console.error('Error adding points:', e);
    return 0;
  }
};
