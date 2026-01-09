import { collection, doc, setDoc, getDocs, query, where, serverTimestamp, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { getTodayDate } from '../utils/dateUtils';

// Save completed pomodoro session
export const savePomodoroSession = async (userId, duration, mode, linkedBlockId = '') => {
  try {
    const sessionRef = doc(collection(db, 'pomodoroSessions'));
    const today = getTodayDate();
    
    await setDoc(sessionRef, {
      userId,
      date: today,
      duration, // in minutes
      mode, // 'work' or 'break'
      linkedBlockId,
      completedAt: serverTimestamp(),
      createdAt: serverTimestamp()
    });
    
    return { success: true, sessionId: sessionRef.id };
  } catch (error) {
    console.error('Error saving pomodoro session:', error);
    return { success: false, error };
  }
};

// Get today's pomodoro sessions
export const getTodayPomodoroSessions = async (userId) => {
  try {
    const today = getTodayDate();
    const q = query(
      collection(db, 'pomodoroSessions'),
      where('userId', '==', userId),
      where('date', '==', today),
      where('mode', '==', 'work')
    );
    
    const querySnapshot = await getDocs(q);
    const sessions = [];
    querySnapshot.forEach(doc => {
      sessions.push({ id: doc.id, ... doc.data() });
    });
    
    return { success: true, data: sessions };
  } catch (error) {
    console.error('Error getting pomodoro sessions:', error);
    return { success: false, error };
  }
};

// Get pomodoro count for today
export const getTodayPomodoroCount = async (userId) => {
  const result = await getTodayPomodoroSessions(userId);
  if (result.success) {
    return result.data.length;
  }
  return 0;
};

// Delete pomodoro session
export const deletePomodoroSession = async (sessionId) => {
  try {
    await deleteDoc(doc(db, 'pomodoroSessions', sessionId));
    return { success: true };
  } catch (error) {
    console.error('Error deleting pomodoro session:', error);
    return { success: false, error };
  }
};